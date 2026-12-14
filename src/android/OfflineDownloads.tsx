import { useEffect, useState } from "react";
import type { LevelState } from "./offline";
const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];
const fmt = (n: number) => `${(n / 1048576).toLocaleString("zh-CN", { maximumFractionDigits: 1 })} MB`;
export function OfflineDownloads() {
  const [states, setStates] = useState<LevelState[]>([]);
  useEffect(() => {
    const update = () => setStates(LEVELS.map((level) => {
      try { return JSON.parse(window.NativeOffline!.status(level)) as LevelState; }
      catch { return { level, total: 0, downloaded: 0, state: "error", error: "获取状态失败。" }; }
    }));
    update(); const timer = setInterval(update, 500); return () => clearInterval(timer);
  }, []);
  const busy = states.some((s) => ["downloading", "checking", "cancelling", "deleting"].includes(s.state));
  return <section className="panel offline-levels" aria-label="离线下载">
    <h3 className="eyebrow">离线下载</h3>
    <p className="muted">下载各等级的图片和音频,离线也能学习。</p>
    <p className="muted">下载期间请保持应用在前台。取消后已完成的文件会保留,可继续下载。</p>
    {states.map((s) => {
      const active = s.state === "downloading" || s.state === "checking";
      const stopping = s.state === "cancelling" || s.state === "deleting";
      const percent = s.total ? Math.min(100, Math.round(s.downloaded * 100 / s.total)) : 0;
      return <div className="offline-row" key={s.level}>
        <div className="offline-head">
          <strong dir="ltr">{s.level}</strong>
          {s.state === "complete" ? <button className="btn btn-ghost btn-danger" aria-label={`删除 ${s.level} 的离线文件`} disabled={busy} onClick={() => { if (confirm(`删除 ${s.level} 的离线文件?`)) window.NativeOffline?.remove(s.level); }}>删除</button>
          : active ? <button className="btn btn-ghost" aria-label={`取消下载 ${s.level}`} onClick={() => window.NativeOffline?.cancel(s.level)}>取消</button>
          : <button className="btn btn-ghost" disabled={busy || stopping} aria-label={`下载 ${s.level}`} onClick={() => window.NativeOffline?.start(s.level)}>{s.state === "cancelling" ? "正在取消…" : s.state === "deleting" ? "正在删除…" : s.downloaded ? "继续" : "下载"}</button>}
          <span className="offline-size">{fmt(s.total)}</span>
        </div>
        {(active || s.state === "cancelling") && <div className="offline-progress"><progress max={100} value={percent} aria-label={`下载进度 ${s.level}`} /><span>{s.state === "checking" ? "正在检查…" : `${percent}%`}</span></div>}
        {s.state === "error" && <p className="warn-text">{s.error || "下载失败,请重试。"}</p>}
      </div>;
    })}
  </section>;
}
