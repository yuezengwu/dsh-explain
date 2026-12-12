import { auxiliarySystemMessage } from '../src/message-compat.ts'
import { observeSession } from '../src/observer.ts'
import { type AssistantMessage, type Message } from '@deepseek-ai/dsh-llm'
import type { Context } from '@deepseek-ai/cordis'
import SessionProjectionRegistry from '@deepseek-ai/dsh-session-projection'
import * as sessionSdk from '@deepseek-ai/dsh-session'
import { SESSION_FORMAT_VERSION, type Session, type SessionId } from '@deepseek-ai/dsh-session'

type SessionStorePlugin = (ctx: Context) => void

const sessionApi = sessionSdk as typeof sessionSdk & {
  readonly default?: SessionStorePlugin
  readonly Session?: { create(id: SessionId): Session }
  readonly checkSessionLog?: (id: SessionId, header: undefined, seed: undefined, inherited: undefined, mode: 'snapshot') => unknown
}

// Resolve implementations at runtime so their Cordis declarations never
// enter the type graph for a source-linked legacy host.
const storePackage = '@deepseek-ai/dsh-session-store'
const dataPackage = '@deepseek-ai/dsh-session-data'
const splitSession: [
  { default: SessionStorePlugin; Session: { fromData(data: unknown, options: { mode: 'create' }): Session } },
  { ArraySessionData: new (log: unknown) => unknown },
] | undefined = sessionApi.Session === undefined
  ? await Promise.all([import(storePackage), import(dataPackage)])
  : undefined

export const sessionStorePlugin = splitSession?.[0].default ?? sessionApi.default!

const projectionInject = (SessionProjectionRegistry as { readonly inject?: unknown }).inject
const persistedDataPackage = '@deepseek-ai/dsh-session-data-persisted'
const dataService = Array.isArray(projectionInject) && projectionInject.includes('sessionData')
  ? (await import(persistedDataPackage)).default as SessionStorePlugin
  : undefined

export function mountFixtureSessionData(ctx: Context) {
  return dataService ? ctx.plugin(dataService) : undefined
}

export function createFixtureSession(id: SessionId, sessionData?: unknown): Session {
  if (!splitSession) return sessionApi.Session!.create(id)
  const [{ Session }, { ArraySessionData }] = splitSession
  const data = sessionData ?? new ArraySessionData(sessionApi.checkSessionLog!(id, undefined, undefined, undefined, 'snapshot'))
  return Session.fromData(data, { mode: 'create' })
}

/** Synthetic settled message accepted by DSH v1, v2 and v3 Session formats. */
export function settledAssistant<T extends { turn: number; step: number; message: AssistantMessage }>(data: T): T & { stream: never[] } {
  return { ...data, stream: [] }
}

/** Include private system context only on hosts that put system prompts in history. */
export function appendSystemContext(session: Session, text: string): void {
  if (SESSION_FORMAT_VERSION < 3) return
  // Older supported Session declarations do not expose the v3 event. The
  // version gate keeps this fixture on the host's real, validating append path.
  const append = session.append as unknown as (
    type: 'system/message',
    data: { turn: number; step: number; message: Message },
    intent: { surfaceOp: 'append' },
  ) => void
  append.call(session, 'system/message', {
    turn: 1,
    step: 1,
    message: auxiliarySystemMessage(text),
  }, { surfaceOp: 'append' })
}

/** Test-only in-memory transport; production always reads the host page API. */
export function historyReader(session: Session, pageSize = 3): Pick<import('@deepseek-ai/dsh-api-session-controller').SessionController, 'page'> {
  return { page: async (request, signal) => {
    signal.throwIfAborted()
    const throughSeq = request.throughSeq ?? session.seq - 1
    const events = session.snapshotEvents().filter(event => event.seq <= throughSeq && event.seq < (request.beforeSeq ?? Infinity))
    return {
      cursor: throughSeq,
      records: events.slice(-pageSize).map(event => ({ type: 'event' as const, event: event as unknown as import('@deepseek-ai/dsh-api-session-controller').SessionWireEvent })),
      hasMore: events.length > pageSize,
    }
  } }
}

export function observedSession(session: Session): import('../src/observer.ts').ObservedSession {
  return observeSession(session, historyReader(session), new AbortController().signal)
}
