import { auxiliarySystemMessage } from '../src/message-compat.ts'
import { observeSession } from '../src/observer.ts'
import { type AssistantMessage, type Message } from '@deepseek-ai/dsh-llm'
import type { Context } from '@deepseek-ai/cordis'
import * as sessionSdk from '@deepseek-ai/dsh-session'
import { SESSION_FORMAT_VERSION, type Session, type SessionId } from '@deepseek-ai/dsh-session'

const legacySession = sessionSdk as typeof sessionSdk & {
  readonly default?: typeof import('@deepseek-ai/dsh-session-store').default
  readonly Session?: { create(id: SessionId): Session }
}
const splitSession = legacySession.Session === undefined
  ? await Promise.all([import('@deepseek-ai/dsh-session-store'), import('@deepseek-ai/dsh-session-data')])
  : undefined

// In source-linked tests the legacy and split packages have different private
// types; the selected plugin and fixture always belong to the active SDK.
export const sessionStorePlugin = (splitSession?.[0].default ?? legacySession.default) as unknown as (ctx: Context) => void

export function createFixtureSession(id: SessionId): Session {
  if (!splitSession) return legacySession.Session!.create(id)
  const [{ Session }, { ArraySessionData }] = splitSession
  // The older SDKs expose Session.create but do not all export this validator.
  const { checkSessionLog } = sessionSdk as unknown as {
    checkSessionLog(id: SessionId, header: undefined, seed: undefined, inherited: undefined, mode: 'snapshot'): ConstructorParameters<typeof ArraySessionData>[0]
  }
  const log = checkSessionLog(id, undefined, undefined, undefined, 'snapshot')
  return Session.fromData(new ArraySessionData(log), { mode: 'create' }) as unknown as Session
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
