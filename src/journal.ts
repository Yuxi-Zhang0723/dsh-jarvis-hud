/** Memory only. This is the complete event vocabulary. Even errors carry no payload. */
export const events = {
  native: ['P02', 'Windows 语音检测完成'],
  paired: ['P01', '本机服务已配对'],
  mic: ['A02', '听写通道已开启'],
  meter: ['A03', '电平检查已开始'],
  lock: ['S02', '模拟目标已锁定'],
  wake: ['A01', '唤醒已确认'],
  command: ['C01', '指令已接收'],
  speak: ['V01', '开始播报'],
  interrupt: ['V02', '播报已中断'],
  report: ['R01', '模拟状态已更新'],
  fault: ['F01', '语音暂不可用'],
  scan: ['S01', '模拟扫描已启动'],
  flat: ['G01', '切换二维显示'],
  mute: ['V03', '已静音'],
  unmute: ['V04', '播报已恢复'],
} as const
export type EventName = keyof typeof events
export interface JournalEntry {
  kind: EventName
  time: string
  id: number
}
export function record(
  entries: readonly JournalEntry[],
  kind: EventName,
  at = new Date(),
): readonly JournalEntry[] {
  if (!Object.hasOwn(events, kind)) return entries
  const time = at.toTimeString().slice(0, 8)
  if (entries[0]?.time === time && entries[0].kind === kind) return entries
  return [{ kind, time, id: 1 + (entries[0]?.id ?? 0) }, ...entries.slice(0, 31)]
}
