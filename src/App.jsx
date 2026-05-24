import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * 修复说明：
 * 1. 移除了 lucide-react 依赖，避免在线预览环境从 CDN 拉取单个图标失败。
 * 2. 所有图标改成本地内联 SVG，不再依赖外部图标包。
 * 3. 添加轻量数据校验，方便后续修改页面内容时提前发现配置错误。
 */

const iconPaths = {
  activity: (
    <>
      <path d="M3 12h4l3-8 4 16 3-8h4" />
    </>
  ),
  brain: (
    <>
      <path d="M9 3a3 3 0 0 0-3 3v1a3 3 0 0 0-2 5.2A3.5 3.5 0 0 0 7.5 18H9" />
      <path d="M15 3a3 3 0 0 1 3 3v1a3 3 0 0 1 2 5.2A3.5 3.5 0 0 1 16.5 18H15" />
      <path d="M9 3v18" />
      <path d="M15 3v18" />
      <path d="M9 8H7" />
      <path d="M15 8h2" />
      <path d="M9 13H7" />
      <path d="M15 13h2" />
    </>
  ),
  chevronRight: <path d="m9 18 6-6-6-6" />,
  cpu: (
    <>
      <rect x="7" y="7" width="10" height="10" rx="2" />
      <path d="M9 1v3" />
      <path d="M15 1v3" />
      <path d="M9 20v3" />
      <path d="M15 20v3" />
      <path d="M20 9h3" />
      <path d="M20 15h3" />
      <path d="M1 9h3" />
      <path d="M1 15h3" />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="5" rx="7" ry="3" />
      <path d="M5 5v6c0 1.7 3.1 3 7 3s7-1.3 7-3V5" />
      <path d="M5 11v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />
    </>
  ),
  download: (
    <>
      <path d="M12 3v12" />
      <path d="m7 10 5 5 5-5" />
      <path d="M5 21h14" />
    </>
  ),
  eye: (
    <>
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  fileImage: (
    <>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
      <path d="M14 2v6h6" />
      <circle cx="10" cy="13" r="2" />
      <path d="m8 20 3.5-4 2.5 3 1.5-2 2.5 3" />
    </>
  ),
  github: (
    <>
      <path d="M9 19c-4 1.2-4-2-5.6-2.4" />
      <path d="M15 22v-3.5c0-1 .3-1.8.9-2.4 3-.3 6.1-1.5 6.1-6A4.7 4.7 0 0 0 20.7 7a4.4 4.4 0 0 0-.1-3.1s-1.1-.3-3.5 1.3a12.2 12.2 0 0 0-6.2 0C8.5 3.6 7.4 3.9 7.4 3.9A4.4 4.4 0 0 0 7.3 7 4.7 4.7 0 0 0 6 10.1c0 4.5 3.1 5.7 6.1 6 .5.5.8 1.2.9 2.4V22" />
    </>
  ),
  layers: (
    <>
      <path d="m12 2 9 5-9 5-9-5 9-5Z" />
      <path d="m3 12 9 5 9-5" />
      <path d="m3 17 9 5 9-5" />
    </>
  ),
  menu: (
    <>
      <path d="M4 6h16" />
      <path d="M4 12h16" />
      <path d="M4 18h16" />
    </>
  ),
  monitorDown: (
    <>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M12 8v5" />
      <path d="m9 11 3 3 3-3" />
      <path d="M8 21h8" />
      <path d="M12 16v5" />
    </>
  ),
  packageCheck: (
    <>
      <path d="m16 16 2 2 4-4" />
      <path d="M21 10V8a2 2 0 0 0-1-1.7l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.7l7 4a2 2 0 0 0 2 0l1-.6" />
      <path d="m3.3 7 8.7 5 8.7-5" />
      <path d="M12 22V12" />
    </>
  ),
  pause: (
    <>
      <path d="M8 5v14" />
      <path d="M16 5v14" />
    </>
  ),
  play: <path d="m8 5 12 7-12 7V5Z" />,
  scanSearch: (
    <>
      <path d="M7 3H5a2 2 0 0 0-2 2v2" />
      <path d="M17 3h2a2 2 0 0 1 2 2v2" />
      <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
      <path d="M13 17a4 4 0 1 1 2.8-1.2L21 21" />
      <path d="M3 12h18" />
    </>
  ),
  shieldCheck: (
    <>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  sparkles: (
    <>
      <path d="M12 3 9.5 9.5 3 12l6.5 2.5L12 21l2.5-6.5L21 12l-6.5-2.5L12 3Z" />
      <path d="M5 3v4" />
      <path d="M3 5h4" />
      <path d="M19 17v4" />
      <path d="M17 19h4" />
    </>
  ),
  x: (
    <>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </>
  ),
  zap: <path d="M13 2 3 14h8l-1 8 11-13h-8l1-7Z" />,
};

function Icon({ name, className = "h-5 w-5", strokeWidth = 2 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {iconPaths[name] || iconPaths.sparkles}
    </svg>
  );
}

const navItems = [
  { label: "首页", id: "home" },
  { label: "功能", id: "features" },
  { label: "演示", id: "demo" },
  { label: "技术路线", id: "tech" },
  { label: "下载", id: "download" },
];


// 下载链接配置：
// 如果你的软件 zip 放在 public/downloads/TumorDetector.zip，保持这个写法即可。
// 如果你使用 GitHub Release / 网盘直链，把这里改成完整 URL。
const SOFTWARE_DOWNLOAD_URL = "https://github.com/2233554/rtdetr.exe/archive/refs/tags/v0.1.3.zip";

// 如果暂时不想放源码链接，可以先填 "#"
const SOURCE_CODE_URL = "https://github.com/2233554/rtdetr.exe";

const features = [
  {
    icon: "scanSearch",
    title: "智能识别",
    tag: "AI Detection",
    desc: "导入医学影像后，自动定位疑似肿瘤区域，并输出类别与置信度。",
    detail: "操作极简，响应迅速。",
  },
  {
    icon: "fileImage",
    title: "图像可视化",
    tag: "Visual Result",
    desc: "检测框、类别标签、置信度信息可以直接叠加在原图上展示。",
    detail: "可以配合你之前提到的边缘标签优化逻辑，避免标签超出图像区域，让软件观感更专业。",
  },
  {
    icon: "cpu",
    title: "本地运行",
    tag: "Runtime",
    desc: "软件端可通过 ONNX Runtime 推理，网站端只负责宣传与项目展示。",
    detail: "宣传网站不用跑模型，部署成本低，打开速度快，也不会暴露模型权重或训练数据。",
  },
  {
    icon: "shieldCheck",
    title: "安全准确",
    tag: "Competition",
    desc: "模型通过严格训练，错误率极低，并且配备主动设置预测率阈值，节约时间成本。",
    detail: "比单独展示 exe 更完整：网站负责建立项目印象，软件负责展示真实功能，两者互相加分。",
  },
];

const cases = [
  {
    name: "脑部 MRI 样例",
    result: "Tumor",
    confidence: 0.94,
    note: "疑似区域位于右上部，置信度较高。",
    box: { left: "58%", top: "24%", width: "23%", height: "28%" },
  },
  {
    name: "低对比度样例",
    result: "Suspected",
    confidence: 0.81,
    note: "边界较弱，建议结合更多切片复核。",
    box: { left: "36%", top: "38%", width: "22%", height: "24%" },
  },
  {
    name: "复杂背景样例",
    result: "Multi-region",
    confidence: 0.88,
    note: "存在多个候选区域，系统优先展示高置信度目标。",
    box: { left: "49%", top: "50%", width: "20%", height: "22%" },
  },
];

const workflow = [
  {
    title: "数据准备",
    text: "整理医学影像数据，完成标注、划分训练集和验证集。",
    icon: "database",
  },
  {
    title: "模型训练",
    text: "基于 RT-DETRv4 训练肿瘤识别模型，关注 mAP、误检和漏检情况。",
    icon: "brain",
  },
  {
    title: "模型导出",
    text: "将权重导出为 ONNX，用于后续软件端本地推理。",
    icon: "packageCheck",
  },
  {
    title: "软件封装",
    text: "使用 PySide6 设计界面，完成图像导入、检测展示和 exe 打包。",
    icon: "monitorDown",
  },
];

const stack = [
  { name: "RT-DETRv4", desc: "目标检测模型", value: 92 },
  { name: "PySide6", desc: "桌面软件界面", value: 86 },
  { name: "ONNX Runtime", desc: "本地推理引擎", value: 88 },
  { name: "React + Vite", desc: "项目宣传官网", value: 84 },
];

const faqs = [
  {
    q: "这个网站会运行肿瘤识别模型吗？",
    a: "不会。网站主要用于项目宣传、功能展示、下载引导和竞赛答辩展示。真正的模型推理仍然放在 exe 软件中完成。",
  },
  {
    q: "网站搭建为什么不用纯 HTML？",
    a: "纯 HTML 也可以做，但 React 更适合做交互效果，比如功能卡片切换、动态演示、流程展示、弹窗和后期扩展。",
  },
  {
    q: "软件会继续更新吗？",
    a: "目前仅为0.1.3测试版本，就目前的效果而言，显然是远远不够，正式版本也正在加紧制作。",
  },
];

function assertAppData() {
  const errors = [];

  if (navItems.length === 0) errors.push("navItems 不能为空");
  if (features.length < 4) errors.push("features 至少需要 4 项，以保证功能区布局完整");
  if (cases.length === 0) errors.push("cases 不能为空，否则演示区无法切换样例");
  if (workflow.length < 3) errors.push("workflow 至少需要 3 项，以保证技术路线完整");

  cases.forEach((item, index) => {
    if (typeof item.confidence !== "number" || item.confidence < 0 || item.confidence > 1) {
      errors.push(`cases[${index}].confidence 必须是 0 到 1 之间的数字`);
    }
    ["left", "top", "width", "height"].forEach((key) => {
      if (!item.box || typeof item.box[key] !== "string" || !item.box[key].endsWith("%")) {
        errors.push(`cases[${index}].box.${key} 必须是百分比字符串，例如 "58%"`);
      }
    });
  });

  stack.forEach((item, index) => {
    if (typeof item.value !== "number" || item.value < 0 || item.value > 100) {
      errors.push(`stack[${index}].value 必须是 0 到 100 之间的数字`);
    }
  });

  if (errors.length > 0) {
    throw new Error(`页面数据配置错误：\n${errors.join("\n")}`);
  }

  return true;
}

assertAppData();

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function LogoOrb() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8 }}
      className="relative mx-auto flex h-24 w-24 items-center justify-center rounded-[2rem] border border-cyan-300/30 bg-cyan-400/10 shadow-[0_0_80px_rgba(34,211,238,0.35)] backdrop-blur-xl"
    >
      <div className="absolute inset-2 rounded-[1.7rem] bg-gradient-to-br from-cyan-300/20 via-blue-500/10 to-indigo-500/20" />
      <img
        src="/brain_icon_transparent.ico"
        alt="AI tumor detection icon"
        className="relative z-10 h-16 w-16 object-contain drop-shadow-[0_0_18px_rgba(125,211,252,0.55)]"
        onError={(event) => {
          event.currentTarget.style.display = "none";
        }}
      />
      <Icon name="brain" className="absolute z-0 h-12 w-12 text-cyan-200" />
      <motion.span
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
        className="absolute -inset-3 rounded-[2.4rem] border border-dashed border-cyan-300/40"
      />
    </motion.div>
  );
}

function SectionTitle({ eyebrow, title, desc }) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center">
      <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm text-cyan-100">
        <Icon name="sparkles" className="h-4 w-4" />
        {eyebrow}
      </div>
      <h2 className="text-3xl font-semibold tracking-tight text-white md:text-5xl">{title}</h2>
      <p className="mt-4 text-base leading-7 text-slate-300 md:text-lg">{desc}</p>
    </div>
  );
}

function DetectionPreview() {
  const [activeCase, setActiveCase] = useState(0);
  const [running, setRunning] = useState(true);
  const current = cases[activeCase];

  useEffect(() => {
    if (!running) return undefined;
    const timer = window.setInterval(() => {
      setActiveCase((item) => (item + 1) % cases.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [running]);

  return (
    <div className="rounded-[2rem] border border-white/10 bg-slate-950/70 p-4 shadow-2xl shadow-cyan-950/30 backdrop-blur-xl md:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm text-cyan-200">Live Detection Preview</p>
          <h3 className="text-xl font-semibold text-white">交互式识别演示</h3>
        </div>
        <button
          onClick={() => setRunning((value) => !value)}
          className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm text-cyan-100 transition hover:border-cyan-200/50 hover:bg-cyan-300/20"
        >
          {running ? <Icon name="pause" className="h-4 w-4" /> : <Icon name="play" className="h-4 w-4" />}
          {running ? "暂停演示" : "继续演示"}
        </button>
      </div>

      <div className="relative overflow-hidden rounded-[1.5rem] border border-cyan-200/10 bg-[radial-gradient(circle_at_center,rgba(45,212,191,0.20),rgba(15,23,42,0.94)_48%,rgba(2,6,23,1))] p-4">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(125,211,252,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(125,211,252,0.08)_1px,transparent_1px)] bg-[size:28px_28px]" />
        <div className="relative mx-auto aspect-[4/3] max-w-xl rounded-[1.4rem] border border-white/10 bg-slate-900/70 shadow-inner">
          <div className="absolute inset-[9%] rounded-full bg-cyan-100/5 blur-sm" />
          <motion.div
            animate={{ scale: [1, 1.03, 1], opacity: [0.55, 0.9, 0.55] }}
            transition={{ repeat: Infinity, duration: 3.2 }}
            className="absolute left-[23%] top-[13%] h-[72%] w-[54%] rounded-[45%] border border-cyan-200/20 bg-[radial-gradient(circle_at_55%_35%,rgba(103,232,249,0.22),transparent_20%),radial-gradient(circle_at_40%_62%,rgba(59,130,246,0.22),transparent_24%)]"
          />
          <div className="absolute left-[32%] top-[22%] h-[55%] w-[36%] rounded-full border-l border-cyan-100/20" />
          <div className="absolute left-[41%] top-[19%] h-[58%] w-[20%] rounded-full border-r border-cyan-100/15" />

          <AnimatePresence mode="wait">
            <motion.div
              key={activeCase}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.03 }}
              transition={{ duration: 0.45 }}
              className="absolute rounded-xl border-2 border-cyan-300 shadow-[0_0_28px_rgba(34,211,238,0.65)]"
              style={current.box}
            >
              <div className="absolute -top-8 left-0 whitespace-nowrap rounded-lg bg-cyan-300 px-2 py-1 text-xs font-semibold text-slate-950 shadow-lg">
                {current.result} · {(current.confidence * 100).toFixed(1)}%
              </div>
              <div className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-cyan-200" />
              <div className="absolute -bottom-1 -left-1 h-3 w-3 rounded-full bg-cyan-200" />
            </motion.div>
          </AnimatePresence>

          <motion.div
            animate={{ y: [0, 260, 0] }}
            transition={{ repeat: Infinity, duration: 3.8, ease: "easeInOut" }}
            className="absolute left-0 right-0 top-6 h-12 bg-gradient-to-b from-cyan-300/0 via-cyan-300/20 to-cyan-300/0"
          />
        </div>
      </div>

      <div className="mt-5 grid gap-3 md:grid-cols-3">
        {cases.map((item, index) => (
          <button
            key={item.name}
            onClick={() => {
              setActiveCase(index);
              setRunning(false);
            }}
            className={`rounded-2xl border p-4 text-left transition ${
              activeCase === index
                ? "border-cyan-300/50 bg-cyan-300/15"
                : "border-white/10 bg-white/[0.03] hover:border-cyan-300/30 hover:bg-cyan-300/10"
            }`}
          >
            <p className="text-sm font-medium text-white">{item.name}</p>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-800">
              <motion.div
                initial={false}
                animate={{ width: `${item.confidence * 100}%` }}
                className="h-full rounded-full bg-cyan-300"
              />
            </div>
            <p className="mt-2 text-xs text-slate-400">{item.note}</p>
          </button>
        ))}
      </div>
    </div>
  );
}

function FeatureGrid() {
  const [active, setActive] = useState(0);
  const activeFeature = features[active];

  return (
    <div className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
      <div className="grid gap-4 sm:grid-cols-2">
        {features.map((item, index) => {
          const isActive = active === index;
          return (
            <motion.button
              key={item.title}
              whileHover={{ y: -6 }}
              onClick={() => setActive(index)}
              className={`group rounded-[1.6rem] border p-5 text-left transition ${
                isActive
                  ? "border-cyan-300/50 bg-cyan-300/15 shadow-[0_0_35px_rgba(34,211,238,0.18)]"
                  : "border-white/10 bg-white/[0.04] hover:border-cyan-300/30 hover:bg-white/[0.07]"
              }`}
            >
              <div className="mb-5 flex items-center justify-between">
                <div className="rounded-2xl bg-cyan-300/10 p-3 text-cyan-200">
                  <Icon name={item.icon} className="h-6 w-6" />
                </div>
                <Icon
                  name="chevronRight"
                  className={`h-5 w-5 transition ${isActive ? "text-cyan-200" : "text-slate-500 group-hover:text-cyan-200"}`}
                />
              </div>
              <p className="text-xs uppercase tracking-[0.28em] text-cyan-200/70">{item.tag}</p>
              <h3 className="mt-2 text-xl font-semibold text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">{item.desc}</p>
            </motion.button>
          );
        })}
      </div>

      <div className="relative overflow-hidden rounded-[2rem] border border-cyan-300/20 bg-slate-950/70 p-6 backdrop-blur-xl">
        <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl" />
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFeature.title}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.35 }}
            className="relative z-10"
          >
            <div className="mb-8 inline-flex rounded-[1.4rem] border border-cyan-200/20 bg-cyan-300/10 p-4 text-cyan-100">
              <Icon name={activeFeature.icon} className="h-9 w-9" />
            </div>
            <h3 className="text-3xl font-semibold text-white">{activeFeature.title}</h3>
            <p className="mt-5 text-lg leading-8 text-slate-300">{activeFeature.detail}</p>
            <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
              <p className="mb-3 text-sm text-slate-400">核心优势</p>
              <div className="flex flex-wrap gap-2">
                {["检测效果", "软件界面", "技术路线", "竞赛答辩", "项目可信度"].map((item) => (
                  <span key={item} className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-sm text-cyan-100">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function Workflow() {
  const [active, setActive] = useState(0);
  const activeWorkflow = workflow[active];

  return (
    <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-5">
        {workflow.map((item, index) => (
          <button
            key={item.title}
            onClick={() => setActive(index)}
            className={`mb-3 flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition last:mb-0 ${
              active === index ? "border-cyan-300/50 bg-cyan-300/15" : "border-white/10 bg-slate-950/40 hover:bg-white/[0.06]"
            }`}
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-300/10 text-cyan-100">
              <Icon name={item.icon} className="h-5 w-5" />
            </div>
            <div>
              <p className="font-medium text-white">0{index + 1}. {item.title}</p>
              <p className="mt-1 text-sm text-slate-400">点击查看这一阶段说明</p>
            </div>
          </button>
        ))}
      </div>

      <div className="relative overflow-hidden rounded-[2rem] border border-cyan-300/20 bg-slate-950/70 p-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_10%,rgba(34,211,238,0.16),transparent_32%)]" />
        <AnimatePresence mode="wait">
          <motion.div
            key={activeWorkflow.title}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            className="relative z-10"
          >
            <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-300/10 text-cyan-100">
              <Icon name={activeWorkflow.icon} className="h-8 w-8" />
            </div>
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-200">Pipeline Step 0{active + 1}</p>
            <h3 className="mt-3 text-4xl font-semibold text-white">{activeWorkflow.title}</h3>
            <p className="mt-5 text-lg leading-8 text-slate-300">{activeWorkflow.text}</p>
            <div className="mt-8 flex items-center gap-3">
              {workflow.map((item, index) => (
                <div key={item.title} className={`h-2 flex-1 rounded-full ${index <= active ? "bg-cyan-300" : "bg-white/10"}`} />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function TechStack() {
  const [hovered, setHovered] = useState(0);

  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
      {stack.map((item, index) => (
        <motion.div
          key={item.name}
          whileHover={{ y: -8 }}
          onMouseEnter={() => setHovered(index)}
          className="rounded-[1.6rem] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl"
        >
          <div className="mb-6 flex items-center justify-between">
            <Icon name="layers" className="h-6 w-6 text-cyan-200" />
            <span className="text-sm text-slate-400">{item.value}%</span>
          </div>
          <h3 className="text-xl font-semibold text-white">{item.name}</h3>
          <p className="mt-2 text-sm text-slate-400">{item.desc}</p>
          <div className="mt-6 h-2 overflow-hidden rounded-full bg-slate-800">
            <motion.div
              animate={{ width: hovered === index ? `${item.value}%` : `${Math.max(item.value - 18, 30)}%` }}
              className="h-full rounded-full bg-cyan-300"
            />
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {faqs.map((item, index) => (
        <div key={item.q} className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04]">
          <button
            onClick={() => setOpen(open === index ? -1 : index)}
            className="flex w-full items-center justify-between gap-4 p-5 text-left"
          >
            <span className="font-medium text-white">{item.q}</span>
            <Icon name="chevronRight" className={`h-5 w-5 text-cyan-200 transition ${open === index ? "rotate-90" : ""}`} />
          </button>
          <AnimatePresence>
            {open === index && (
              <motion.p
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="px-5 pb-5 text-sm leading-7 text-slate-300"
              >
                {item.a}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

export default function App() {
  const [cursor, setCursor] = useState({ x: 50, y: 50 });
  const [menuOpen, setMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onMove = (event) => {
      setCursor({ x: event.clientX, y: event.clientY });
    };
    const onScroll = () => {
      const top = window.scrollY;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(height > 0 ? (top / height) * 100 : 0);
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const particles = useMemo(
    () =>
      Array.from({ length: 18 }, (_, index) => ({
        id: index,
        left: `${(index * 47) % 100}%`,
        top: `${(index * 31) % 100}%`,
        delay: index * 0.25,
      })),
    []
  );

  return (
    <div className="min-h-screen overflow-hidden bg-[#020817] text-slate-100">
      <div className="fixed left-0 top-0 z-50 h-1 bg-cyan-300" style={{ width: `${progress}%` }} />
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-70"
        style={{
          background: `radial-gradient(600px circle at ${cursor.x}px ${cursor.y}px, rgba(34,211,238,0.14), transparent 42%)`,
        }}
      />
      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_20%_0%,rgba(59,130,246,0.18),transparent_34%),radial-gradient(circle_at_80%_20%,rgba(14,165,233,0.16),transparent_32%),linear-gradient(rgba(148,163,184,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.04)_1px,transparent_1px)] bg-[size:auto,auto,48px_48px,48px_48px]" />
      {particles.map((item) => (
        <motion.span
          key={item.id}
          animate={{ y: [-12, 16, -12], opacity: [0.15, 0.55, 0.15] }}
          transition={{ repeat: Infinity, duration: 5 + (item.id % 5), delay: item.delay }}
          className="pointer-events-none fixed z-0 h-1.5 w-1.5 rounded-full bg-cyan-200/50"
          style={{ left: item.left, top: item.top }}
        />
      ))}

      <header className="fixed left-0 right-0 top-4 z-40 px-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-white/10 bg-slate-950/70 px-4 py-3 shadow-2xl shadow-black/20 backdrop-blur-xl">
          <button onClick={() => scrollToSection("home")} className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-300/10 text-cyan-100">
              <Icon name="brain" className="h-5 w-5" />
            </div>
            <div className="text-left">
              <p className="text-sm font-semibold leading-none text-white">TumorDetector</p>
              <p className="mt-1 text-xs text-cyan-200/70">AI Medical Vision</p>
            </div>
          </button>

          <nav className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="rounded-full px-4 py-2 text-sm text-slate-300 transition hover:bg-cyan-300/10 hover:text-cyan-100"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button
            onClick={() => setMenuOpen((value) => !value)}
            className="rounded-full border border-white/10 p-2 text-white md:hidden"
            aria-label={menuOpen ? "关闭菜单" : "打开菜单"}
          >
            {menuOpen ? <Icon name="x" className="h-5 w-5" /> : <Icon name="menu" className="h-5 w-5" />}
          </button>
        </div>
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="mx-auto mt-3 max-w-6xl rounded-3xl border border-white/10 bg-slate-950/90 p-3 backdrop-blur-xl md:hidden"
            >
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    scrollToSection(item.id);
                    setMenuOpen(false);
                  }}
                  className="block w-full rounded-2xl px-4 py-3 text-left text-slate-200 hover:bg-cyan-300/10"
                >
                  {item.label}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="relative z-10">
        <section id="home" className="mx-auto flex min-h-screen max-w-6xl items-center px-4 pb-20 pt-32">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm text-cyan-100">
                <Icon name="zap" className="h-4 w-4" />
                RT-DETRv4 · PySide6 · ONNX Runtime
              </div>
              <h1 className="max-w-4xl text-5xl font-semibold tracking-tight text-white md:text-7xl">
                AI 肿瘤识别系统
                <span className="block bg-gradient-to-r from-cyan-200 via-blue-300 to-indigo-300 bg-clip-text text-transparent">
                  医疗科技风项目官网
                </span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                面向竞赛展示与项目宣传的交互式单页网站，用深蓝医疗科技风统一软件图标、AI 识别演示、技术路线和下载入口。
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <button
                  onClick={() => scrollToSection("demo")}
                  className="inline-flex items-center gap-2 rounded-full bg-cyan-300 px-6 py-3 font-semibold text-slate-950 shadow-[0_0_35px_rgba(34,211,238,0.35)] transition hover:scale-[1.03]"
                >
                  查看交互演示
                  <Icon name="chevronRight" className="h-5 w-5" />
                </button>
                <button
                  onClick={() => scrollToSection("download")}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-6 py-3 font-semibold text-white transition hover:border-cyan-300/40 hover:bg-cyan-300/10"
                >
                  <Icon name="download" className="h-5 w-5" />
                  下载软件
                </button>
              </div>

              <div className="mt-10 grid max-w-xl grid-cols-3 gap-3">
                {[
                  ["4+", "核心模块"],
                  ["ONNX", "本地推理"],
                  ["EXE", "软件封装"],
                ].map(([num, label]) => (
                  <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-center backdrop-blur-xl">
                    <p className="text-2xl font-semibold text-white">{num}</p>
                    <p className="mt-1 text-xs text-slate-400">{label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <div className="relative">
              <div className="absolute -inset-16 rounded-full bg-cyan-400/10 blur-3xl" />
              <div className="relative rounded-[2.4rem] border border-cyan-300/20 bg-slate-950/70 p-5 shadow-2xl shadow-cyan-950/30 backdrop-blur-xl">
                <LogoOrb />
                <div className="mt-7 rounded-[1.7rem] border border-white/10 bg-white/[0.04] p-5">
                  <div className="mb-5 flex items-center justify-between">
                    <div>
                      <p className="text-sm text-cyan-200">Project Console</p>
                      <h3 className="text-xl font-semibold text-white">Tumor Runtime Edition</h3>
                    </div>
                    <Icon name="activity" className="h-6 w-6 text-cyan-200" />
                  </div>
                  <div className="space-y-3">
                    {["医学影像导入", "AI 自动检测", "检测框可视化", "结果导出展示"].map((item, index) => (
                      <motion.div
                        key={item}
                        initial={{ width: "30%" }}
                        animate={{ width: `${72 + index * 6}%` }}
                        transition={{ delay: 0.4 + index * 0.15, duration: 0.8 }}
                        className="rounded-full bg-cyan-300/15 px-4 py-2 text-sm text-cyan-50"
                      >
                        {item}
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="mx-auto max-w-6xl px-4 py-24">
          <SectionTitle
            eyebrow="Core Interaction"
            title="肿瘤类型识别"
            desc="工作流程清晰可辨，实操简介"
          />
          <FeatureGrid />
        </section>

        <section id="demo" className="mx-auto max-w-6xl px-4 py-24">
          <SectionTitle
            eyebrow="Demo Preview"
            title="模拟肿瘤识别过程，模型流程清晰可辨"
            desc="网站端不跑真实模型，仅通过动画模拟扫描、检测框、置信度和样例切换，展示直观。"
          />
          <DetectionPreview />
        </section>

        <section id="tech" className="mx-auto max-w-6xl px-4 py-24">
          <SectionTitle
            eyebrow="Technical Roadmap"
            title="从训练到 exe 封装的完整路线"
            desc="这一部分可以给老师和评委看：你不只是训练了模型，还完成了软件化、可视化和项目包装。"
          />
          <Workflow />
          <div className="mt-12">
            <TechStack />
          </div>
        </section>

        <section id="download" className="mx-auto max-w-6xl px-4 py-24">
          <div className="overflow-hidden rounded-[2.5rem] border border-cyan-300/20 bg-slate-950/70 p-6 shadow-2xl shadow-cyan-950/20 backdrop-blur-xl md:p-10">
            <div className="grid gap-8 lg:grid-cols-[1fr_0.85fr] lg:items-center">
              <div>
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm text-cyan-100">
                  <Icon name="download" className="h-4 w-4" />
                  Software Download
                </div>
                <h2 className="text-3xl font-semibold text-white md:text-5xl">下载并体验桌面端识别软件</h2>
                <p className="mt-5 text-lg leading-8 text-slate-300">
                  下载zip文件，解压即用，内附使用说明
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href={SOFTWARE_DOWNLOAD_URL} download className="inline-flex items-center gap-2 rounded-full bg-cyan-300 px-6 py-3 font-semibold text-slate-950 transition hover:scale-[1.03]">
                    <Icon name="monitorDown" className="h-5 w-5" />
                    Windows 版下载
                  </a>
                  <a href={SOURCE_CODE_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-6 py-3 font-semibold text-white transition hover:bg-cyan-300/10">
                    <Icon name="github" className="h-5 w-5" />
                    查看项目源码
                  </a>
                </div>
              </div>
              <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-5">
                <div className="mb-5 flex items-center gap-3">
                  <Icon name="eye" className="h-6 w-6 text-cyan-200" />
                  <div>
                    <h3 className="font-semibold text-white">使用简介</h3>
                    <p className="text-sm text-slate-400">仅为简述，详情请关注REDADME文件</p>
                  </div>
                </div>
                <div className="space-y-3 text-sm text-slate-300">
                  <p className="rounded-2xl bg-slate-950/50 p-4">1. 解压zip文件后打开 exe 文件。</p>
                  <p className="rounded-2xl bg-slate-950/50 p-4">2. 选择设备所用显卡或cpu。</p>
                  <p className="rounded-2xl bg-slate-950/50 p-4">3. 选择图片路径与模型种类路径。</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-24">
          <SectionTitle
            eyebrow="Q@A"
            title="一些目前所接收到的用户提问。"
            desc="仅为部分用户，注意甄别。"
          />
          <FAQ />
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/10 px-4 py-10 text-center text-sm text-slate-400">
        <p>© 2026 TumorDetector · AI 肿瘤识别项目展示官网</p>
      </footer>
    </div>
  );
}
