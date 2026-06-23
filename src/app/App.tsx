import { useState } from "react";
import logoImg from "@/imports/23-1.png";
import {
  BookOpen, Cpu, Coins, Upload, Search, Bell, FileText, Users,
  ArrowUpRight, ArrowDownRight, Database, Globe, Shield, BarChart3,
  Clock, CheckCircle2, XCircle, Sparkles, Trophy, Gift, History,
  Settings, ChevronRight, Home, Menu, X, TrendingUp,
  ChevronDown, ChevronUp, AlertCircle, UserCheck, PlusCircle,
  Sliders, RefreshCw, Plus, FolderOpen, Folder, Filter,
  Ship, Wheat, FileBarChart, Scale, Package, Zap,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type Role = "user" | "knowledge_admin" | "admin";

const ROLES = [
  { id: "user" as Role,           label: "普通用户",   name: "刘建国", dept: "油脂油料事业部", level: "普通员工", title: "高级交易员",   monthlyQuota: 500,  balance: 760  },
  { id: "knowledge_admin" as Role, label: "知识管理员", name: "陈思雨", dept: "研究中心",       level: "普通员工", title: "研究员",       monthlyQuota: 500,  balance: 1180 },
  { id: "admin" as Role,           label: "管理员",     name: "王建平", dept: "数字科技部",     level: "中层管理", title: "数字化总监",   monthlyQuota: 1000, balance: 2840 },
];

// ─── Folders — 三级知识体系 ───────────────────────────────────────────────────

type SubFolder = { name: string; count: number; subs?: string[] };
type Folder = { id: string; name: string; count: number; icon?: React.ReactNode; color?: string; children?: SubFolder[] };

const FOLDERS: Folder[] = [
  { id: "all", name: "全部", count: 1897 },
  { id: "variety", name: "品种研究", count: 387, icon: <Wheat size={16} />, color: "text-blue-600 bg-blue-50 border-blue-100",
    children: [
      { name: "黑色",   count: 98,  subs: ["螺纹钢", "铁矿石", "焦炭", "焦煤", "热轧卷板", "不锈钢"] },
      { name: "有色",   count: 76,  subs: ["铜", "铝", "锌", "铅", "镍", "锡"] },
      { name: "能源化工", count: 84, subs: ["原油", "天然气/LNG", "甲醇", "聚乙烯", "聚丙烯", "PTA"] },
      { name: "农产品", count: 102, subs: ["大豆/豆粕/豆油", "玉米/淀粉", "小麦/面粉", "棕榈油", "菜籽油", "白糖"] },
      { name: "新能源", count: 27,  subs: ["碳酸锂", "钴", "硅料", "磷酸铁锂", "锰"] },
    ],
  },
  { id: "intel", name: "市场情报", count: 291, icon: <TrendingUp size={16} />, color: "text-blue-600 bg-blue-50 border-blue-100",
    children: [
      { name: "产区动态", count: 68 },
      { name: "港口库存", count: 54 },
      { name: "船期货盘", count: 47 },
      { name: "价格行情", count: 89 },
      { name: "政策前沿", count: 33 },
    ],
  },
  { id: "customer", name: "客商管理", count: 198, icon: <UserCheck size={16} />, color: "text-blue-600 bg-blue-50 border-blue-100",
    children: [
      { name: "客户资质档案", count: 87 },
      { name: "供应商评估",   count: 62 },
      { name: "合作记录",     count: 34 },
      { name: "两张清单",     count: 15 },
    ],
  },
  { id: "risk", name: "风险合规", count: 218, icon: <Shield size={16} />, color: "text-blue-600 bg-blue-50 border-blue-100",
    children: [
      { name: "信用风险", count: 45 },
      { name: "法律法规", count: 63 },
      { name: "监管政策", count: 52 },
      { name: "合规文件", count: 38 },
      { name: "套保方案", count: 20 },
    ],
  },
  { id: "contract", name: "合同法务", count: 142, icon: <Scale size={16} />, color: "text-blue-600 bg-blue-50 border-blue-100",
    children: [
      { name: "贸易合同模板", count: 58 },
      { name: "结算条款",     count: 49 },
      { name: "争议处理",     count: 35 },
    ],
  },
  { id: "logistics", name: "物流仓储", count: 103, icon: <Ship size={16} />, color: "text-blue-600 bg-blue-50 border-blue-100",
    children: [
      { name: "港口操作规范", count: 32 },
      { name: "仓储管理",     count: 28 },
      { name: "运输方案",     count: 25 },
      { name: "货损处理",     count: 18 },
    ],
  },
  { id: "corp", name: "企业管理", count: 384, icon: <FileBarChart size={16} />, color: "text-blue-600 bg-blue-50 border-blue-100",
    children: [
      { name: "规章制度", count: 86, subs: ["客户管理类", "安全管理类", "信息管理类", "纪检审计类", "党建群团类", "经营管理类", "法人治理类", "综合管理类", "风控法务类", "人力资源类", "财务管理类", "物流管理类", "投资管理类", "信息披露类", "资金管理类"] },
      { name: "公司纪要", count: 48 },
      { name: "主题例会", count: 36 },
      { name: "报销规范", count: 22 },
      { name: "招采规范", count: 30 },
      { name: "培训资料", count: 54 },
      { name: "企业文化", count: 18 },
      { name: "两张清单", count: 20 },
    ],
  },
  { id: "digital", name: "数字化支持", count: 174, icon: <Zap size={16} />, color: "text-blue-600 bg-blue-50 border-blue-100",
    children: [
      { name: "启迪问答",     count: 52 },
      { name: "系统FAQ",      count: 38 },
      { name: "系统操作手册", count: 44 },
      { name: "职能部室知识库", count: 40 },
    ],
  },
];

type DocStatus = "approved" | "pending" | "rejected";

// ─── Documents — 大宗贸易真实文档 ─────────────────────────────────────────────

const ALL_DOCS = [
  {
    id: "1", folder: "variety",
    title: "2024年Q3全球大豆供需平衡表深度分析",
    type: "行业报告", author: "陈思雨", avatar: "陈", date: "2024-06-20 09:15", size: "3.8 MB",
    status: "approved" as DocStatus, coins: 10,
    desc: "涵盖美国、巴西、阿根廷三大产区产量预估，国内外需求端变化及全球期末库存预判",
  },
  {
    id: "2", folder: "intel",
    title: "巴西马托格罗索州大豆产区实地调研报告",
    type: "行业报告", author: "赵磊", avatar: "赵", date: "2024-06-19 14:30", size: "6.2 MB",
    status: "approved" as DocStatus, coins: 10,
    desc: "赴巴西主产区实地走访，记录土地准备、天气条件、农机投入及农户种植意向",
  },
  {
    id: "3", folder: "intel",
    title: "马来西亚棕榈油出口关税政策变动解读",
    type: "竞品信息", author: "刘建国", avatar: "刘", date: "2024-06-18 11:00", size: "1.4 MB",
    status: "pending" as DocStatus, coins: 8,
    desc: "解读马方最新出口税率调整方案对国内棕榈油进口成本及利润窗口的影响",
  },
  {
    id: "4", folder: "variety",
    title: "俄乌局势对全球小麦贸易格局影响评估",
    type: "行业报告", author: "陈思雨", avatar: "陈", date: "2024-06-17 16:45", size: "4.1 MB",
    status: "approved" as DocStatus, coins: 10,
    desc: "评估黑海航运受阻、俄罗斯出口禁令对国际小麦价格及替代来源结构的长期影响",
  },
  {
    id: "5", folder: "customer",
    title: "华粮集团信用资质尽职调查报告",
    type: "客户信息", author: "刘建国", avatar: "刘", date: "2024-06-16 10:20", size: "2.7 MB",
    status: "pending" as DocStatus, coins: 8,
    desc: "对华粮集团工商注册、财务健康、历史合作记录及授信额度的全面评估",
  },
  {
    id: "6", folder: "risk",
    title: "CBOT大豆1月合约跨期套保操作方案",
    type: "业务分析报告", author: "孙志远", avatar: "孙", date: "2024-06-15 15:00", size: "1.9 MB",
    status: "approved" as DocStatus, coins: 10,
    desc: "针对当前基差结构设计的跨期套保操作路径，含头寸比例、止损线及滚仓节奏",
  },
  {
    id: "7", folder: "logistics",
    title: "宁波港大豆散货接卸作业标准化操作手册",
    type: "客户信息", author: "张海涛", avatar: "张", date: "2024-06-14 09:30", size: "5.3 MB",
    status: "approved" as DocStatus, coins: 8,
    desc: "规范大豆散货船舶靠港、卸货、取样、移库全流程操作，适用于宁波港所有合作码头",
  },
  {
    id: "8", folder: "intel",
    title: "2024年国内玉米深加工需求跟踪月报（6月）",
    type: "行业报告", author: "陈思雨", avatar: "陈", date: "2024-06-13 13:10", size: "2.2 MB",
    status: "pending" as DocStatus, coins: 10,
    desc: "追踪全国主要玉米深加工企业开机率、库存天数及采购价格，预判7月采购节奏",
  },
  {
    id: "9", folder: "contract",
    title: "CIF贸易术语大宗商品采购合同标准模板v4.2",
    type: "业务分析报告", author: "李法务", avatar: "李", date: "2024-06-12 11:00", size: "0.8 MB",
    status: "approved" as DocStatus, coins: 10,
    desc: "适用于CIF条款下大宗商品进口采购，含品质异议、装运条款、信用证开立要求",
  },
  {
    id: "10", folder: "variety",
    title: "印度尼西亚天然气LNG现货市场季度报告",
    type: "行业报告", author: "赵磊", avatar: "赵", date: "2024-06-11 10:45", size: "3.5 MB",
    status: "rejected" as DocStatus, coins: 0,
    desc: "",
  },
  {
    id: "11", folder: "corp",
    title: "浙商中拓员工手册2024版",
    type: "规章制度", author: "人力资源部", avatar: "人", date: "2024-01-05 09:00", size: "4.8 MB",
    status: "approved" as DocStatus, coins: 8,
    desc: "涵盖集团人事制度、考勤管理、薪酬福利、行为准则及奖惩机制，全员适用",
  },
  {
    id: "12", folder: "corp",
    title: "2024年5月经营分析主题例会纪要",
    type: "公司纪要", author: "综合管理部", avatar: "综", date: "2024-05-28 18:00", size: "1.1 MB",
    status: "approved" as DocStatus, coins: 5,
    desc: "5月经营分析会议主要议题：Q2贸易量达成情况、成本管控专项、下月重点工作部署",
  },
  {
    id: "13", folder: "corp",
    title: "差旅费用报销规范及标准（2024修订版）",
    type: "报销规范", author: "财务管理部", avatar: "财", date: "2024-03-01 10:00", size: "0.9 MB",
    status: "approved" as DocStatus, coins: 5,
    desc: "差旅费用报销标准（按职级分档），含机票、住宿、交通、餐饮及境外出差补贴说明",
  },
  {
    id: "14", folder: "risk",
    title: "大宗商品进出口贸易相关法律法规汇编2024",
    type: "法律法规", author: "法务合规部", avatar: "法", date: "2024-04-10 14:00", size: "6.7 MB",
    status: "approved" as DocStatus, coins: 10,
    desc: "整合海关法、外贸法、期货交易管理条例及最新贸易摩擦应对法规，供业务团队参考",
  },
  {
    id: "15", folder: "corp",
    title: "国家粮食安全战略政策前沿解读（2024年6月）",
    type: "政策前沿", author: "陈思雨", avatar: "陈", date: "2024-06-03 11:30", size: "2.3 MB",
    status: "approved" as DocStatus, coins: 8,
    desc: "解读中央一号文件、粮食收储政策新动向及对国内大宗粮油贸易市场的影响研判",
  },
  {
    id: "16", folder: "digital",
    title: "知识中台系统FAQ（常见问题解答）",
    type: "系统FAQ", author: "数字科技部", avatar: "数", date: "2024-05-15 10:00", size: "0.6 MB",
    status: "approved" as DocStatus, coins: 5,
    desc: "覆盖账号注册、文档上传、积分获取、智能应用使用及常见报错处理等高频问题",
  },
  {
    id: "17", folder: "digital",
    title: "企业知识库系统操作手册v2.1",
    type: "系统操作手册", author: "数字科技部", avatar: "数", date: "2024-05-20 14:00", size: "3.2 MB",
    status: "approved" as DocStatus, coins: 5,
    desc: "知识中台全功能操作指引，含知识上传、检索、审核、积分管理及权限设置说明",
  },
  {
    id: "18", folder: "corp",
    title: "新员工大宗贸易业务入职培训课件",
    type: "培训资料", author: "人力资源部", avatar: "人", date: "2024-02-20 09:00", size: "8.4 MB",
    status: "approved" as DocStatus, coins: 8,
    desc: "覆盖大宗商品贸易基础知识、公司业务体系、合规要求及系统工具使用，适合新进业务人员",
  },
];

// ─── Transactions ─────────────────────────────────────────────────────────────

const MY_TXS = [
  { id: "1", type: "income" as const, desc: "6月份固定配额发放",                        amount: 500,  date: "2024-06-01", balance: 760 },
  { id: "2", type: "income" as const, desc: "上传《棕榈油关税政策解读》审核通过",         amount: 8,    date: "2024-06-05", balance: 768 },
  { id: "3", type: "expense" as const, desc: "生成智能客商分析报告（华粮集团）×1次",      amount: -10,  date: "2024-06-08", balance: 758 },
  { id: "4", type: "income" as const, desc: "上传《华粮集团尽职调查》审核通过",           amount: 8,    date: "2024-06-12", balance: 766 },
  { id: "5", type: "expense" as const, desc: "调用大模型翻译英文CBOT合约条款 ×1份",      amount: -5,   date: "2024-06-15", balance: 761 },
  { id: "6", type: "expense" as const, desc: "生成品种情报（大豆基差周报）×1份",          amount: -20,  date: "2024-06-18", balance: 741 },
];

// ─── Admin users ──────────────────────────────────────────────────────────────

const ADMIN_USERS = [
  { name: "王建平", dept: "数字科技部", level: "中层", quota: 1000, balance: 2840, used: 310, uploads: 8 },
  { name: "陈思雨", dept: "研究中心", level: "普通", quota: 500, balance: 1180, used: 120, uploads: 18 },
  { name: "刘建国", dept: "油脂油料事业部", level: "普通", quota: 500, balance: 760, used: 95, uploads: 5 },
  { name: "赵磊", dept: "粮食事业部", level: "普通", quota: 500, balance: 430, used: 210, uploads: 9 },
  { name: "孙志远", dept: "风险管理部", level: "中层", quota: 1000, balance: 1560, used: 440, uploads: 12 },
  { name: "张海涛", dept: "物流仓储部", level: "普通", quota: 500, balance: 615, used: 55, uploads: 4 },
  { name: "李法务", dept: "法务合规部", level: "普通", quota: 500, balance: 890, used: 70, uploads: 7 },
  { name: "叶明", dept: "市场部", level: "普通", quota: 500, balance: 733, used: 121, uploads: 18 },
  { name: "王斌宇", dept: "国际贸易部", level: "普通", quota: 500, balance: 869, used: 382, uploads: 17 },
  { name: "廖桂", dept: "市场部", level: "中层", quota: 1000, balance: 436, used: 709, uploads: 18 },
  { name: "郭勇", dept: "采购部", level: "普通", quota: 500, balance: 885, used: 11, uploads: 14 },
  { name: "冯静", dept: "油脂油料事业部", level: "高层", quota: 2000, balance: 1190, used: 315, uploads: 12 },
  { name: "袁兰雪", dept: "油脂油料事业部", level: "普通", quota: 500, balance: 912, used: 183, uploads: 20 },
  { name: "许浩强", dept: "品质管理部", level: "中层", quota: 1000, balance: 952, used: 398, uploads: 19 },
  { name: "卢英玉", dept: "品质管理部", level: "高层", quota: 2000, balance: 827, used: 1478, uploads: 16 },
  { name: "罗芳军", dept: "品质管理部", level: "普通", quota: 500, balance: 434, used: 127, uploads: 6 },
  { name: "卢英", dept: "期货部", level: "高层", quota: 2000, balance: 3526, used: 382, uploads: 4 },
  { name: "田健飞", dept: "物流仓储部", level: "中层", quota: 1000, balance: 1291, used: 212, uploads: 12 },
  { name: "方婷", dept: "人力资源部", level: "普通", quota: 500, balance: 801, used: 302, uploads: 12 },
  { name: "潘强刚", dept: "财务部", level: "普通", quota: 500, balance: 730, used: 382, uploads: 9 },
  { name: "高洋", dept: "国际贸易部", level: "中层", quota: 1000, balance: 1743, used: 255, uploads: 4 },
  { name: "姚玲华", dept: "采购部", level: "普通", quota: 500, balance: 825, used: 9, uploads: 9 },
  { name: "徐霞", dept: "法务合规部", level: "中层", quota: 1000, balance: 1439, used: 80, uploads: 2 },
  { name: "田兰", dept: "法务合规部", level: "中层", quota: 1000, balance: 1445, used: 416, uploads: 19 },
  { name: "蒋飞", dept: "油脂油料事业部", level: "普通", quota: 500, balance: 571, used: 21, uploads: 13 },
  { name: "苏秀雪", dept: "研究中心", level: "高层", quota: 2000, balance: 3815, used: 488, uploads: 7 },
  { name: "宋娜", dept: "期货部", level: "普通", quota: 500, balance: 910, used: 0, uploads: 8 },
  { name: "赵平", dept: "期货部", level: "高层", quota: 2000, balance: 1141, used: 77, uploads: 20 },
  { name: "钟洋", dept: "国际贸易部", level: "普通", quota: 500, balance: 466, used: 102, uploads: 20 },
  { name: "冯秀兰", dept: "粮食事业部", level: "普通", quota: 500, balance: 657, used: 214, uploads: 19 },
  { name: "余涛", dept: "国际贸易部", level: "中层", quota: 1000, balance: 1465, used: 118, uploads: 20 },
  { name: "杜秀", dept: "财务部", level: "普通", quota: 500, balance: 529, used: 193, uploads: 15 },
  { name: "邱文", dept: "粮食事业部", level: "中层", quota: 1000, balance: 837, used: 128, uploads: 5 },
  { name: "宋丽", dept: "品质管理部", level: "中层", quota: 1000, balance: 951, used: 182, uploads: 3 },
  { name: "夏玲强", dept: "粮食事业部", level: "中层", quota: 1000, balance: 395, used: 775, uploads: 13 },
  { name: "黄飞", dept: "数字科技部", level: "中层", quota: 1000, balance: 1796, used: 622, uploads: 6 },
  { name: "林峰", dept: "油脂油料事业部", level: "普通", quota: 500, balance: 954, used: 12, uploads: 8 },
  { name: "苏娜", dept: "粮食事业部", level: "高层", quota: 2000, balance: 2868, used: 1484, uploads: 12 },
  { name: "潘敏敏", dept: "风险管理部", level: "普通", quota: 500, balance: 258, used: 391, uploads: 3 },
  { name: "沈杰", dept: "数字科技部", level: "中层", quota: 1000, balance: 1263, used: 766, uploads: 6 },
  { name: "方峰", dept: "战略发展部", level: "普通", quota: 500, balance: 429, used: 10, uploads: 6 },
  { name: "胡辉", dept: "油脂油料事业部", level: "普通", quota: 500, balance: 420, used: 145, uploads: 11 },
  { name: "郑玲", dept: "物流仓储部", level: "普通", quota: 500, balance: 397, used: 237, uploads: 18 },
  { name: "吴国", dept: "粮食事业部", level: "中层", quota: 1000, balance: 1275, used: 728, uploads: 8 },
  { name: "程英", dept: "油脂油料事业部", level: "中层", quota: 1000, balance: 940, used: 448, uploads: 6 },
  { name: "蔡兰", dept: "油脂油料事业部", level: "普通", quota: 500, balance: 679, used: 226, uploads: 17 },
  { name: "田敏", dept: "法务合规部", level: "中层", quota: 1000, balance: 976, used: 205, uploads: 17 },
  { name: "朱国磊", dept: "粮食事业部", level: "普通", quota: 500, balance: 939, used: 330, uploads: 3 },
  { name: "杨婷兰", dept: "期货部", level: "中层", quota: 1000, balance: 550, used: 764, uploads: 3 },
  { name: "钟浩霞", dept: "物流仓储部", level: "普通", quota: 500, balance: 662, used: 4, uploads: 12 },
  { name: "杨兰娜", dept: "市场部", level: "高层", quota: 2000, balance: 3087, used: 905, uploads: 5 },
  { name: "徐斌兰", dept: "国际贸易部", level: "普通", quota: 500, balance: 692, used: 387, uploads: 10 },
  { name: "彭伟雪", dept: "粮食事业部", level: "普通", quota: 500, balance: 360, used: 270, uploads: 15 },
  { name: "孙杰杰", dept: "油脂油料事业部", level: "普通", quota: 500, balance: 904, used: 212, uploads: 15 },
  { name: "唐杰平", dept: "期货部", level: "普通", quota: 500, balance: 972, used: 247, uploads: 12 },
  { name: "马丽", dept: "物流仓储部", level: "普通", quota: 500, balance: 157, used: 25, uploads: 2 },
  { name: "任刚", dept: "财务部", level: "高层", quota: 2000, balance: 841, used: 1293, uploads: 14 },
  { name: "马平", dept: "油脂油料事业部", level: "普通", quota: 500, balance: 282, used: 7, uploads: 1 },
  { name: "廖超勇", dept: "数字科技部", level: "普通", quota: 500, balance: 529, used: 161, uploads: 12 },
  { name: "蒋静", dept: "期货部", level: "普通", quota: 500, balance: 994, used: 123, uploads: 11 },
  { name: "卢兰静", dept: "财务部", level: "普通", quota: 500, balance: 676, used: 276, uploads: 18 },
  { name: "张国", dept: "战略发展部", level: "高层", quota: 2000, balance: 1618, used: 91, uploads: 4 },
  { name: "周华", dept: "油脂油料事业部", level: "普通", quota: 500, balance: 967, used: 160, uploads: 19 },
  { name: "邱帆", dept: "油脂油料事业部", level: "中层", quota: 1000, balance: 464, used: 724, uploads: 9 },
  { name: "姚斌", dept: "人力资源部", level: "普通", quota: 500, balance: 480, used: 286, uploads: 15 },
  { name: "吴辉", dept: "期货部", level: "中层", quota: 1000, balance: 1245, used: 575, uploads: 11 },
  { name: "苏玲", dept: "品质管理部", level: "高层", quota: 2000, balance: 1764, used: 666, uploads: 9 },
  { name: "姚兰", dept: "人力资源部", level: "中层", quota: 1000, balance: 1124, used: 603, uploads: 1 },
  { name: "沈国", dept: "法务合规部", level: "普通", quota: 500, balance: 610, used: 93, uploads: 3 },
  { name: "林兰", dept: "研究中心", level: "普通", quota: 500, balance: 622, used: 115, uploads: 10 },
  { name: "罗秀英", dept: "法务合规部", level: "高层", quota: 2000, balance: 1651, used: 793, uploads: 13 },
  { name: "马桂", dept: "财务部", level: "普通", quota: 500, balance: 584, used: 217, uploads: 1 },
  { name: "罗洋玲", dept: "品质管理部", level: "中层", quota: 1000, balance: 1580, used: 704, uploads: 11 },
  { name: "吴玲", dept: "国际贸易部", level: "普通", quota: 500, balance: 693, used: 103, uploads: 19 },
  { name: "韩辉", dept: "法务合规部", level: "普通", quota: 500, balance: 170, used: 274, uploads: 7 },
  { name: "蔡艳", dept: "采购部", level: "普通", quota: 500, balance: 402, used: 139, uploads: 14 },
  { name: "彭敏", dept: "品质管理部", level: "普通", quota: 500, balance: 387, used: 8, uploads: 5 },
  { name: "董辉浩", dept: "数字科技部", level: "普通", quota: 500, balance: 762, used: 216, uploads: 14 },
  { name: "陈杰兰", dept: "战略发展部", level: "中层", quota: 1000, balance: 819, used: 419, uploads: 10 },
  { name: "邱超", dept: "品质管理部", level: "普通", quota: 500, balance: 760, used: 268, uploads: 5 },
  { name: "吴涛磊", dept: "国际贸易部", level: "普通", quota: 500, balance: 454, used: 21, uploads: 16 },
  { name: "杨婷芳", dept: "期货部", level: "普通", quota: 500, balance: 730, used: 304, uploads: 2 },
  { name: "胡玲", dept: "油脂油料事业部", level: "普通", quota: 500, balance: 232, used: 64, uploads: 14 },
  { name: "余玲", dept: "人力资源部", level: "普通", quota: 500, balance: 174, used: 392, uploads: 12 },
  { name: "邓刚玉", dept: "数字科技部", level: "普通", quota: 500, balance: 782, used: 272, uploads: 15 },
  { name: "曹玲宇", dept: "物流仓储部", level: "普通", quota: 500, balance: 961, used: 301, uploads: 1 },
  { name: "张辉", dept: "人力资源部", level: "中层", quota: 1000, balance: 345, used: 284, uploads: 19 } 
];

const SPECIAL_REQS = [
  { id: "r1", name: "油脂油料事业部", reason: "大豆贸易旺季，需密集生成客商分析报告及品种研报，申请额外积分配额", amount: 3000, status: "pending" as DocStatus, date: "2024-06-10" },
  { id: "r2", name: "研究中心",       reason: "配合集团年度大宗商品战略报告编制，需频繁生成品种情报与智能研报",    amount: 5000, status: "pending" as DocStatus, date: "2024-06-14" },
  { id: "r3", name: "风险管理部",     reason: "Q2套保专项操作期间大量调用合同智审功能",                          amount: 2000, status: "approved" as DocStatus, date: "2024-06-02" },
];

// ─── Shared UI ────────────────────────────────────────────────────────────────

function StatusBadge({ status }: { status: DocStatus }) {
  const map = {
    approved: { label: "已通过", cls: "bg-emerald-50 text-emerald-600 border border-emerald-100", icon: <CheckCircle2 size={10} /> },
    pending:  { label: "待审核", cls: "bg-amber-50 text-amber-600 border border-amber-100",       icon: <Clock size={10} />        },
    rejected: { label: "已驳回", cls: "bg-rose-50 text-rose-600 border border-rose-100",          icon: <XCircle size={10} />      },
  };
  const { label, cls, icon } = map[status];
  return <span className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full font-medium ${cls}`}>{icon}{label}</span>;
}

function UploadModal({ onClose }: { onClose: () => void }) {
  const [dragging, setDragging] = useState(false);
  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white border border-border rounded-2xl p-6 w-full max-w-lg shadow-xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-5">
          <div>
            <div className="font-bold text-foreground font-display text-lg">上传知识文档</div>
            <div className="text-xs text-muted-foreground mt-0.5">审核通过后系统自动发放拓拓币奖励</div>
          </div>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground p-1 rounded-lg hover:bg-muted transition-colors"><X size={18} /></button>
        </div>
        <div
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => { e.preventDefault(); setDragging(false); }}
          className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors cursor-pointer ${dragging ? "border-primary bg-primary/5" : "border-border hover:border-primary/40 hover:bg-muted/30"}`}
        >
          <Upload size={28} className="text-muted-foreground mx-auto mb-2" />
          <div className="text-sm font-semibold text-foreground">拖拽文件至此，或点击选择</div>
          <div className="text-xs text-muted-foreground mt-1">支持 PDF、Word、Excel、PPT · 单文件 ≤ 50MB</div>
        </div>
        <div className="mt-4 space-y-3">
          <input placeholder="文档标题（如：2024年Q3大豆供需平衡分析）" className="w-full bg-muted border border-border rounded-lg px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary transition-colors" />
          <select className="w-full bg-muted border border-border rounded-lg px-3 py-2.5 text-sm text-foreground outline-none focus:border-primary transition-colors">
            <option value="">选择知识分类</option>
            {FOLDERS.slice(1).map((f) => <option key={f.id}>{f.name}</option>)}
          </select>
          <select className="w-full bg-muted border border-border rounded-lg px-3 py-2.5 text-sm text-foreground outline-none focus:border-primary transition-colors">
            <option value="">文档类型（影响积分奖励）</option>
            <option>原创行业报告 / 业务分析报告（+10币/份）</option>
            <option>有效市场情报 / 客户 / 竞品信息（+8币/份）</option>
            <option>知识库完善 / 纠错 / 历史数据补充（+5~10币/项）</option>
          </select>
        </div>
        <div className="mt-4 p-3 bg-primary/5 border border-primary/15 rounded-lg space-y-1">
          <div className="text-xs font-semibold text-primary mb-1">积分奖励说明（第五条）</div>
          {[
            ["原创行业报告、业务分析报告", "+10 币/份"],
            ["有效行业情报、客户/竞品信息", "+8 币/份"],
            ["完善目录、纠错、补充历史数据", "+5~10 币/项"],
          ].map(([t, r]) => (
            <div key={t} className="flex justify-between text-xs">
              <span className="text-muted-foreground">{t}</span>
              <span className="text-primary font-semibold font-mono">{r}</span>
            </div>
          ))}
        </div>
        <button className="w-full mt-4 py-2.5 bg-primary hover:bg-primary/90 text-white text-sm font-semibold rounded-lg transition-colors">提交审核</button>
      </div>
    </div>
  );
}

// ─── Knowledge View ───────────────────────────────────────────────────────────

function DocCard({ doc }: { doc: typeof ALL_DOCS[0] }) {
  const folder = FOLDERS.find(f => f.id === doc.folder);
  const iconColorMap: Record<string, string> = {
    variety: "text-amber-600 bg-amber-50", intel: "text-blue-600 bg-blue-50",
    customer: "text-violet-600 bg-violet-50", risk: "text-rose-600 bg-rose-50",
    contract: "text-indigo-600 bg-indigo-50", logistics: "text-emerald-600 bg-emerald-50",
    corp: "text-sky-600 bg-sky-50", digital: "text-purple-600 bg-purple-50",
  };
  const iconMap: Record<string, React.ReactNode> = {
    variety: <Wheat size={16} />, intel: <TrendingUp size={16} />, customer: <UserCheck size={16} />,
    risk: <Shield size={16} />, contract: <Scale size={16} />, logistics: <Ship size={16} />,
    corp: <FileBarChart size={16} />, digital: <Zap size={16} />,
  };

  return (
    <div className="bg-white border border-border rounded-xl p-4 hover:border-primary/30 hover:shadow-md hover:shadow-primary/5 transition-all cursor-pointer group">
      <div className="flex items-start gap-3 mb-2.5">
        <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${iconColorMap[doc.folder] ?? "text-primary bg-primary/8"}`}>
          {iconMap[doc.folder] ?? <FileText size={16} />}
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-semibold text-foreground font-display text-sm leading-snug group-hover:text-primary transition-colors line-clamp-2">{doc.title}</div>
          <div className="text-xs text-muted-foreground mt-0.5">{folder?.name} · {doc.type}</div>
        </div>
        <StatusBadge status={doc.status} />
      </div>
      <div className="text-xs text-muted-foreground leading-relaxed line-clamp-2 min-h-[2.5rem] mb-3">
        {doc.desc || "暂无文档摘要"}
      </div>
      <div className="flex items-center justify-between pt-2.5 border-t border-border">
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <div className="w-5 h-5 rounded-full bg-gradient-to-br from-primary/60 to-blue-400 flex items-center justify-center text-white text-xs font-bold">{doc.avatar}</div>
          <span>{doc.author}</span>
          <span className="text-border">·</span>
          <span className="font-mono">{doc.date.split(" ")[0]}</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="font-mono">{doc.size}</span>
          {doc.coins > 0 && <span className="text-primary font-mono font-semibold">+{doc.coins}币</span>}
        </div>
      </div>
    </div>
  );
}

function ReviewCard({ doc, onApprove, onReject, done }: {
  doc: typeof ALL_DOCS[0]; onApprove: () => void; onReject: () => void; done?: "approved" | "rejected";
}) {
  const folder = FOLDERS.find(f => f.id === doc.folder);
  return (
    <div className="bg-white border border-border rounded-xl p-4">
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 rounded-lg bg-amber-50 flex items-center justify-center flex-shrink-0"><FileText size={15} className="text-amber-500" /></div>
        <div className="flex-1 min-w-0">
          <div className="font-semibold text-foreground text-sm">{doc.title}</div>
          <div className="flex flex-wrap gap-x-3 mt-1 text-xs text-muted-foreground">
            <span>上传人：{doc.author}</span>
            <span>分类：{folder?.name}</span>
            <span>类型：{doc.type}</span>
            <span className="font-mono">{doc.date}</span>
            <span>{doc.size}</span>
          </div>
          <div className="mt-1.5 text-xs">预计积分奖励：<span className="text-primary font-semibold font-mono">+{doc.coins} 拓拓币</span></div>
          {doc.desc && <div className="mt-1 text-xs text-muted-foreground line-clamp-1">{doc.desc}</div>}
        </div>
        <div className="flex-shrink-0">
          {done ? (
            <span className={`text-xs px-2.5 py-1 rounded-lg font-semibold ${done === "approved" ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"}`}>
              {done === "approved" ? "✓ 已通过" : "✗ 已驳回"}
            </span>
          ) : (
            <div className="flex gap-2">
              <button onClick={onReject} className="text-xs px-3 py-1.5 border border-border rounded-lg text-muted-foreground hover:border-rose-200 hover:text-rose-600 hover:bg-rose-50 transition-colors">驳回</button>
              <button onClick={onApprove} className="text-xs px-3 py-1.5 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-semibold">通过</button>
            </div>
          )}
        </div>
      </div>
      {!done && (
        <div className="mt-3 pt-3 border-t border-border">
          <textarea placeholder="审核意见（选填）" rows={2} className="w-full text-xs bg-muted border border-border rounded-lg px-3 py-2 text-foreground placeholder:text-muted-foreground outline-none focus:border-primary resize-none transition-colors" />
        </div>
      )}
    </div>
  );
}

function KnowledgeView({ role, user, initialFolder }: { role: Role; user: typeof ROLES[0]; initialFolder?: string }) {
  const [showUpload, setShowUpload] = useState(false);
  const [tab, setTab] = useState<"all" | "mine" | "review">(role === "user" ? "all" : "review");
  const [search, setSearch] = useState("");
  const [activeFolder, setActiveFolder] = useState(initialFolder ?? "all");
  const [activeChild, setActiveChild] = useState<string | null>(null);   // 二级
  const [activeSub, setActiveSub] = useState<string | null>(null);       // 三级
  const [viewMode, setViewMode] = useState<"card" | "list">("card");
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set(["variety", "corp"]));
  const [reviewActions, setReviewActions] = useState<Record<string, "approved" | "rejected">>({});

  const selectFolder = (id: string) => { setActiveFolder(id); setActiveChild(null); setActiveSub(null); };
  const selectChild  = (name: string) => { setActiveChild(name); setActiveSub(null); };
  const selectSub    = (name: string) => { setActiveSub(name); };

  const toggleFolder = (id: string) => setExpandedFolders((prev) => {
    const next = new Set(prev); next.has(id) ? next.delete(id) : next.add(id); return next;
  });

  const currentFolder = FOLDERS.find(f => f.id === activeFolder);
  const currentChild  = currentFolder?.children?.find(c => c.name === activeChild);

  const pendingDocs = ALL_DOCS.filter(d => d.status === "pending");
  const tabDocs = tab === "mine" ? ALL_DOCS.filter(d => d.author === user.name)
    : tab === "review" ? pendingDocs : ALL_DOCS;
  const visibleDocs = tabDocs.filter(d => {
    const mf = activeFolder === "all" || d.folder === activeFolder;
    const ms = !search || d.title.includes(search) || d.author.includes(search) || d.type.includes(search);
    return mf && ms;
  });

  const tabs = [
    ...(role !== "user" ? [{ id: "review" as const, label: "待审核", badge: pendingDocs.length }] : []),
    { id: "all" as const, label: "全部知识库" },
    { id: "mine" as const, label: "我的上传" },
  ];

  return (
    <div className="flex h-full gap-0 overflow-hidden">
      {showUpload && <UploadModal onClose={() => setShowUpload(false)} />}

      {/* Folder tree */}
      <div className="w-44 flex-shrink-0 border-r border-border bg-white flex-col overflow-y-auto hidden md:flex">
        <div className="flex items-center gap-2 px-3 py-3 border-b border-border">
          <div className="flex items-center gap-1.5 flex-1 bg-muted rounded-md px-2 py-1.5 border border-border">
            <Search size={12} className="text-muted-foreground" />
            <input placeholder="搜索分类" className="bg-transparent text-xs text-foreground placeholder:text-muted-foreground outline-none flex-1 w-0" />
          </div>
          {role === "admin" && <button className="p-1 text-muted-foreground hover:text-primary rounded transition-colors"><Plus size={13} /></button>}
        </div>
        <nav className="flex-1 py-1.5 overflow-y-auto">
          <button onClick={() => selectFolder("all")} className={`w-full flex items-center gap-2 px-3 py-2 text-sm transition-colors ${activeFolder === "all" ? "bg-primary/8 text-primary font-semibold" : "text-foreground hover:bg-muted/50"}`}>
            <FolderOpen size={14} className={activeFolder === "all" ? "text-primary" : "text-muted-foreground"} />
            <span className="flex-1 text-left text-xs">全部</span>
            <span className="text-xs text-muted-foreground font-mono">{FOLDERS[0].count}</span>
          </button>
          {FOLDERS.slice(1).map((folder) => (
            <div key={folder.id}>
              {/* 一级 */}
              <button onClick={() => { selectFolder(folder.id); if (folder.children) toggleFolder(folder.id); }}
                className={`w-full flex items-center gap-2 px-3 py-2 text-xs transition-colors ${activeFolder === folder.id && !activeChild ? "bg-primary/8 text-primary font-semibold" : "text-foreground hover:bg-muted/50"}`}>
                {expandedFolders.has(folder.id)
                  ? <FolderOpen size={13} className={activeFolder === folder.id ? "text-primary" : "text-muted-foreground"} />
                  : <Folder size={13} className={activeFolder === folder.id ? "text-primary" : "text-muted-foreground"} />}
                <span className="flex-1 text-left">{folder.name}</span>
                {folder.children && <ChevronDown size={11} className={`text-muted-foreground transition-transform ${expandedFolders.has(folder.id) ? "rotate-180" : ""}`} />}
              </button>
              {/* 二级 */}
              {folder.children && expandedFolders.has(folder.id) && (
                <div className="ml-4 border-l border-border pl-2 mb-0.5">
                  {folder.children.map(child => (
                    <div key={child.name}>
                      <button
                        onClick={() => { selectFolder(folder.id); selectChild(child.name); }}
                        className={`w-full flex items-center gap-1.5 px-2 py-1.5 text-xs rounded transition-colors ${activeFolder === folder.id && activeChild === child.name && !activeSub ? "text-primary font-semibold bg-primary/5" : "text-muted-foreground hover:text-foreground hover:bg-muted/40"}`}
                      >
                        <ChevronRight size={9} className={activeFolder === folder.id && activeChild === child.name ? "text-primary" : ""} />
                        <span className="flex-1 text-left">{child.name}</span>
                        <span className="font-mono opacity-60">{child.count}</span>
                      </button>
                      {/* 三级 (仅展示当前选中二级的子项) */}
                      {activeFolder === folder.id && activeChild === child.name && child.subs && (
                        <div className="ml-3 border-l border-border pl-2 mb-0.5">
                          {child.subs.map(sub => (
                            <button key={sub} onClick={() => selectSub(sub)}
                              className={`w-full flex items-center gap-1 px-2 py-1 text-xs rounded transition-colors ${activeSub === sub ? "text-primary font-semibold" : "text-muted-foreground hover:text-foreground hover:bg-muted/40"}`}>
                              <span className="w-1 h-1 rounded-full bg-current opacity-40 flex-shrink-0" />{sub}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      </div>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <div className="flex items-center gap-3 px-5 py-3 border-b border-border bg-white flex-shrink-0">
          <div className="flex items-center gap-0">
            {tabs.map(t => (
              <button key={t.id} onClick={() => setTab(t.id)} className={`flex items-center gap-1.5 px-4 py-2 text-sm font-medium border-b-2 transition-colors ${tab === t.id ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`}>
                {t.label}
                {"badge" in t && t.badge > 0 && <span className="w-4 h-4 rounded-full bg-amber-500 text-white text-xs flex items-center justify-center font-mono">{t.badge}</span>}
              </button>
            ))}
          </div>
          <div className="flex-1" />
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 bg-muted border border-border rounded-lg px-3 py-1.5">
              <Search size={13} className="text-muted-foreground" />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="搜索知识" className="bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none w-40" />
            </div>
            <button onClick={() => setShowUpload(true)} className="flex items-center gap-1.5 px-3 py-1.5 bg-primary hover:bg-primary/90 text-white text-sm font-semibold rounded-lg transition-colors">
              <Plus size={14} />上传知识
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-5 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:transparent [&::-webkit-scrollbar-thumb]:bg-border [&::-webkit-scrollbar-thumb]:rounded-full">
          {tab === "review" ? (
            /* 待审核 */
            <div className="space-y-3 max-w-3xl">
              {pendingDocs.length === 0 && <div className="text-center py-16 text-muted-foreground text-sm">暂无待审核文档</div>}
              {pendingDocs.map(doc => (
                <ReviewCard key={doc.id} doc={doc} done={reviewActions[doc.id]}
                  onApprove={() => setReviewActions(p => ({ ...p, [doc.id]: "approved" }))}
                  onReject={() => setReviewActions(p => ({ ...p, [doc.id]: "rejected" }))} />
              ))}
            </div>
          ) : tab === "all" && activeFolder === "all" ? (
            /* 一级：所有知识库 */
            <>
              <p className="text-xs text-muted-foreground mb-4">共 <span className="text-foreground font-semibold">{FOLDERS.length - 1}</span> 个知识库</p>
              <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {FOLDERS.slice(1).map(folder => (
                  <button key={folder.id} onClick={() => selectFolder(folder.id)}
                    className="text-left bg-white border border-border rounded-2xl overflow-hidden hover:shadow-md hover:border-primary/25 transition-all group">
                    <div className="bg-blue-50 p-5 flex items-center justify-center h-24">
                      <div className={`w-12 h-12 rounded-xl border flex items-center justify-center ${folder.color}`}>{folder.icon}</div>
                    </div>
                    <div className="px-4 py-3">
                      <div className="font-semibold text-foreground text-sm group-hover:text-primary transition-colors">{folder.name}</div>
                      <div className="text-xs text-muted-foreground mt-0.5">{folder.count} 份文档</div>
                      {folder.children && (
                        <div className="text-xs text-muted-foreground mt-1.5 truncate opacity-60">{folder.children.slice(0, 3).map(c => c.name).join(" · ")}</div>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </>
          ) : tab === "all" && activeFolder !== "all" && !activeChild ? (
            /* 二级：知识库下的子文件夹 */
            <>
              <div className="flex items-center gap-1.5 mb-4 text-xs">
                <button onClick={() => selectFolder("all")} className="text-muted-foreground hover:text-primary transition-colors">全部知识库</button>
                <span className="text-muted-foreground">/</span>
                <span className="font-semibold text-foreground">{currentFolder?.name}</span>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {currentFolder?.children?.map(child => (
                  <button key={child.name} onClick={() => selectChild(child.name)}
                    className="text-left bg-white border border-border rounded-xl overflow-hidden hover:shadow-md hover:border-primary/25 transition-all group">
                    <div className="bg-blue-50 p-4 flex items-center justify-center h-20">
                      <div className="w-10 h-10 rounded-xl border flex items-center justify-center text-blue-600 bg-blue-50 border-blue-100">
                        <Folder size={18} />
                      </div>
                    </div>
                    <div className="px-3 py-2.5">
                      <div className="font-semibold text-foreground text-sm group-hover:text-primary transition-colors">{child.name}</div>
                      <div className="text-xs text-muted-foreground mt-0.5">{child.count} 份文档</div>
                      {child.subs && <div className="text-xs text-muted-foreground mt-1 truncate opacity-60">{child.subs.slice(0, 3).join(" · ")}</div>}
                    </div>
                  </button>
                ))}
              </div>
            </>
          ) : tab === "all" && activeChild && !activeSub && currentChild?.subs ? (
            /* 三级：子文件夹下的细分 */
            <>
              <div className="flex items-center gap-1.5 mb-4 text-xs">
                <button onClick={() => selectFolder("all")} className="text-muted-foreground hover:text-primary transition-colors">全部知识库</button>
                <span className="text-muted-foreground">/</span>
                <button onClick={() => setActiveChild(null)} className="text-muted-foreground hover:text-primary transition-colors">{currentFolder?.name}</button>
                <span className="text-muted-foreground">/</span>
                <span className="font-semibold text-foreground">{activeChild}</span>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {currentChild.subs.map(sub => (
                  <button key={sub} onClick={() => selectSub(sub)}
                    className="text-left bg-white border border-border rounded-xl overflow-hidden hover:shadow-md hover:border-primary/25 transition-all group">
                    <div className="bg-blue-50 p-4 flex items-center justify-center h-20">
                      <div className="w-10 h-10 rounded-xl border flex items-center justify-center text-blue-600 bg-blue-50 border-blue-100">
                        <Folder size={18} />
                      </div>
                    </div>
                    <div className="px-3 py-2.5">
                      <div className="font-semibold text-foreground text-sm group-hover:text-primary transition-colors">{sub}</div>
                      <div className="text-xs text-muted-foreground mt-0.5">点击查看文档</div>
                    </div>
                  </button>
                ))}
              </div>
            </>
          ) : (
            /* 文档列表（三级选中后 or 无子级时） */
            <>
              <div className="flex items-center gap-1.5 mb-4 text-xs flex-wrap">
                <button onClick={() => selectFolder("all")} className="text-muted-foreground hover:text-primary transition-colors">全部知识库</button>
                {activeFolder !== "all" && <><span className="text-muted-foreground">/</span><button onClick={() => setActiveChild(null)} className="text-muted-foreground hover:text-primary transition-colors">{currentFolder?.name}</button></>}
                {activeChild && <><span className="text-muted-foreground">/</span><button onClick={() => setActiveSub(null)} className="text-muted-foreground hover:text-primary transition-colors">{activeChild}</button></>}
                {activeSub && <><span className="text-muted-foreground">/</span><span className="font-semibold text-foreground">{activeSub}</span></>}
              </div>
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs text-muted-foreground">共 <span className="text-foreground font-semibold">{visibleDocs.length}</span> 份文档</p>
                <div className="flex items-center gap-0.5 bg-muted rounded-lg p-0.5 border border-border">
                  <button onClick={() => setViewMode("card")} className={`p-1.5 rounded-md transition-colors ${viewMode === "card" ? "bg-white shadow-sm text-primary" : "text-muted-foreground hover:text-foreground"}`}>
                    <BarChart3 size={13} className="rotate-90" />
                  </button>
                  <button onClick={() => setViewMode("list")} className={`p-1.5 rounded-md transition-colors ${viewMode === "list" ? "bg-white shadow-sm text-primary" : "text-muted-foreground hover:text-foreground"}`}>
                    <FileText size={13} />
                  </button>
                </div>
              </div>
              {visibleDocs.length === 0 ? (
                <div className="text-center py-16 text-muted-foreground text-sm">暂无文档</div>
              ) : viewMode === "card" ? (
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
                  {visibleDocs.map(doc => <DocCard key={doc.id} doc={doc} />)}
                </div>
              ) : (
                <div className="bg-white border border-border rounded-xl overflow-hidden">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border bg-muted/30">
                        <th className="text-left text-xs font-semibold text-muted-foreground px-4 py-3">文档名称</th>
                        <th className="text-left text-xs font-semibold text-muted-foreground px-4 py-3 hidden md:table-cell">类型</th>
                        <th className="text-left text-xs font-semibold text-muted-foreground px-4 py-3 hidden lg:table-cell">上传人</th>
                        <th className="text-left text-xs font-semibold text-muted-foreground px-4 py-3 hidden lg:table-cell">日期</th>
                        <th className="text-left text-xs font-semibold text-muted-foreground px-4 py-3">状态</th>
                        <th className="text-right text-xs font-semibold text-muted-foreground px-4 py-3">大小</th>
                      </tr>
                    </thead>
                    <tbody>
                      {visibleDocs.map((doc, i) => (
                        <tr key={doc.id} className={`hover:bg-muted/20 transition-colors cursor-pointer ${i < visibleDocs.length - 1 ? "border-b border-border" : ""}`}>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2.5">
                              <div className="w-7 h-7 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center flex-shrink-0">
                                <FileText size={12} className="text-blue-600" />
                              </div>
                              <span className="text-sm font-medium text-foreground line-clamp-1">{doc.title}</span>
                            </div>
                          </td>
                          <td className="px-4 py-3 text-xs text-muted-foreground hidden md:table-cell">
                            <span className="px-2 py-0.5 bg-muted rounded">{doc.type}</span>
                          </td>
                          <td className="px-4 py-3 text-sm text-muted-foreground hidden lg:table-cell">{doc.author}</td>
                          <td className="px-4 py-3 text-xs text-muted-foreground font-mono hidden lg:table-cell">{doc.date.split(" ")[0]}</td>
                          <td className="px-4 py-3"><StatusBadge status={doc.status} /></td>
                          <td className="px-4 py-3 text-xs text-muted-foreground font-mono text-right">{doc.size}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Home View ────────────────────────────────────────────────────────────────

function HomeView({ role, user, onNav }: { role: Role; user: typeof ROLES[0]; onNav: (id: string, folder?: string) => void }) {
  const pendingCount = ALL_DOCS.filter(d => d.status === "pending").length;

  const folderBg: Record<string, string> = {
    variety:  "from-blue-100 to-blue-50",
    intel:    "from-blue-100 to-blue-50",
    customer: "from-blue-100 to-blue-50",
    risk:     "from-blue-100 to-blue-50",
    contract: "from-blue-100 to-blue-50",
    logistics:"from-blue-100 to-blue-50",
    corp:     "from-blue-100 to-blue-50",
    digital:  "from-blue-100 to-blue-50",
  };

  return (
    <div className="max-w-4xl mx-auto space-y-10 py-6">

      {/* ── 1. 欢迎标题 ── */}
      <section>
        {role === "knowledge_admin" && pendingCount > 0 && (
          <div className="flex items-center gap-3 p-3.5 mb-6 bg-amber-50 border border-amber-200 rounded-xl">
            <AlertCircle size={15} className="text-amber-500 flex-shrink-0" />
            <span className="text-sm text-amber-700 font-medium">有 {pendingCount} 份文档待审核</span>
            <button onClick={() => onNav("knowledge")} className="ml-auto text-xs px-3 py-1 bg-amber-500 hover:bg-amber-600 text-white rounded-lg font-semibold transition-colors">去审核</button>
          </div>
        )}
        <h1 className="text-4xl font-bold text-foreground leading-tight tracking-tight">
          欢迎来到浙商中拓<br />知识中台
        </h1>
      </section>

      {/* ── 2. 知识文件夹卡片 ── */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold text-foreground">知识库</h2>
          <button onClick={() => onNav("knowledge")} className="text-xs text-primary hover:underline flex items-center gap-0.5">
            查看全部<ChevronRight size={12} />
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {(() => {
            const recentSubs: Record<string, { name: string; date: string }[]> = {
              variety:   [{ name: "农产品", date: "24-06-20" }, { name: "黑色", date: "24-06-17" }, { name: "能源化工", date: "24-06-15" }],
              intel:     [{ name: "价格行情", date: "24-06-19" }, { name: "产区动态", date: "24-06-18" }, { name: "政策前沿", date: "24-06-15" }],
              customer:  [{ name: "客户资质档案", date: "24-06-16" }, { name: "供应商评估", date: "24-06-12" }, { name: "合作记录", date: "24-06-08" }],
              risk:      [{ name: "套保方案", date: "24-06-15" }, { name: "法律法规", date: "24-06-14" }, { name: "监管政策", date: "24-06-10" }],
              contract:  [{ name: "贸易合同模板", date: "24-06-12" }, { name: "结算条款", date: "24-06-09" }, { name: "争议处理", date: "24-06-05" }],
              logistics: [{ name: "港口操作规范", date: "24-06-14" }, { name: "仓储管理", date: "24-06-11" }, { name: "运输方案", date: "24-06-07" }],
              corp:      [{ name: "规章制度", date: "24-06-18" }, { name: "培训资料", date: "24-06-16" }, { name: "公司纪要", date: "24-06-13" }],
              digital:   [{ name: "系统操作手册", date: "24-06-20" }, { name: "系统FAQ", date: "24-06-17" }, { name: "启迪问答", date: "24-06-14" }],
            };
            return FOLDERS.slice(1).map(folder => (
              <button
                key={folder.id}
                onClick={() => onNav("knowledge", folder.id)}
                className="text-left bg-white border border-border rounded-2xl overflow-hidden hover:shadow-md hover:border-primary/20 transition-all group"
              >
                <div className={`bg-gradient-to-br ${folderBg[folder.id]} p-4 flex items-center justify-center h-20`}>
                  <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${folder.color}`}>
                    {folder.icon}
                  </div>
                </div>
                <div className="px-3.5 py-3">
                  <div className="font-semibold text-foreground text-sm leading-snug group-hover:text-primary transition-colors">{folder.name}</div>
                  <div className="text-xs text-muted-foreground mt-1">{folder.count} 份文档</div>
                  <div className="mt-2 space-y-0.5">
                    {(recentSubs[folder.id] ?? []).map(s => (
                      <div key={s.name} className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground truncate max-w-[70%]">{s.name}</span>
                        <span className="text-muted-foreground opacity-60 font-mono flex-shrink-0">{s.date}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </button>
            ));
          })()}
        </div>
      </section>

      {/* ── 3. 智能应用 ── */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold text-foreground">智能应用</h2>
        </div>
        <div className="flex gap-6">
          {/* 企业知识库 */}
          <button onClick={() => onNav("apps")} className="flex flex-col items-center gap-2.5 group">
            <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center text-white shadow-sm group-hover:shadow-md group-hover:scale-105 transition-all">
              <Database size={28} />
            </div>
            <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">中拓智库</span>
          </button>

          {/* 智能情报 */}
          <button onClick={() => onNav("apps")} className="flex flex-col items-center gap-2.5 group">
            <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center text-white shadow-sm group-hover:shadow-md group-hover:scale-105 transition-all">
              <Globe size={28} />
            </div>
            <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">智能情报</span>
          </button>
        </div>
      </section>

    </div>
  );
}

// ─── Apps View ────────────────────────────────────────────────────────────────

const ALL_APPS = [
  {
    id: "1", name: "企业知识库", tag: "核心",
    desc: "检索内部研报、合同、操作规范；文档比对；智能合同录入与合规审查",
    icon: <Database size={19} />, color: "from-blue-600 to-blue-400",
    free: ["知识检索与问答", "文档比对", "智能合同录入与审查"],
    paid: [{ label: "大模型翻译外文文件", cost: "5币/份" }],
  },
  {
    id: "2", name: "智能情报", tag: "热门",
    desc: "实时追踪产区天气、港口库存、船期货盘、政策变动，生成品种情报速报及研报",
    icon: <Globe size={19} />, color: "from-violet-500 to-purple-500",
    free: ["情报速递中心", "情报解读"],
    paid: [{ label: "生成品种情报/智能研报", cost: "20币/份" }],
  },
  {
    id: "3", name: "客商分析助手", tag: "实用",
    desc: "输入企业名称一键生成客户/供应商尽职调查报告，含工商、财务、信用、合作历史",
    icon: <UserCheck size={19} />, color: "from-emerald-500 to-teal-400",
    free: [],
    paid: [{ label: "生成智能客商分析报告", cost: "10币/份" }],
  },
  {
    id: "4", name: "大模型翻译", tag: "常用",
    desc: "专业翻译英文贸易合同、CBOT期货条款、外文产区报告，保留术语精准度",
    icon: <FileBarChart size={19} />, color: "from-orange-500 to-amber-400",
    free: ["普通文本翻译"],
    paid: [{ label: "翻译专业文档", cost: "5币/份" }],
  },
];


// ─── Coins View ───────────────────────────────────────────────────────────────

type GrantRecord = { id: string; name: string; dept: string; amount: number; reason: string; operator: string; date: string; };

const INIT_GRANT_HISTORY: GrantRecord[] = [
  { id: "g1", name: "赵磊",   dept: "粮食事业部",     amount: 200, reason: "大豆采购旺季专项补贴", operator: "王建平", date: "2024-06-10 10:32" },
  { id: "g2", name: "孙志远", dept: "风险管理部",     amount: 500, reason: "Q2套保专项操作期间额外配额", operator: "王建平", date: "2024-06-08 14:15" },
  { id: "g3", name: "刘建国", dept: "油脂油料事业部", amount: 300, reason: "出差期间情报采集专项奖励", operator: "王建平", date: "2024-05-28 09:20" },
  { id: "g4", name: "陈思雨", dept: "研究中心",       amount: 400, reason: "年度大宗商品战略报告编制专项", operator: "王建平", date: "2024-05-15 16:44" },
];

function CoinsView({ role, user }: { role: Role; user: typeof ROLES[0] }) {
  const [tab, setTab] = useState<"mine">("mine");
  const [grantAmounts, setGrantAmounts] = useState<Record<string, string>>({});
  const [grantReasons, setGrantReasons] = useState<Record<string, string>>({});
  const [grantHistory, setGrantHistory] = useState<GrantRecord[]>(INIT_GRANT_HISTORY);
  const [reqActions, setReqActions] = useState<Record<string, "approved" | "rejected">>({});
  const [showRules, setShowRules] = useState(false);

  const handleGrant = (u: typeof ADMIN_USERS[0]) => {
    const amount = parseInt(grantAmounts[u.name] || "0");
    if (!amount || amount <= 0) return;
    const record: GrantRecord = {
      id: `g${Date.now()}`,
      name: u.name, dept: u.dept, amount,
      reason: grantReasons[u.name] || "管理员手动补发",
      operator: "王建平",
      date: new Date().toLocaleString("zh-CN", { year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" }),
    };
    setGrantHistory(h => [record, ...h]);
    setGrantAmounts(p => ({ ...p, [u.name]: "" }));
    setGrantReasons(p => ({ ...p, [u.name]: "" }));
  };

  return (
    <div className="space-y-5">
      {role === "admin" && (
        <div className="flex items-center gap-1 bg-white border border-border rounded-lg p-1 w-fit">
          {([["mine", "我的积分"]] as const).map(([id, label]) => (
            <button key={id} onClick={() => setTab(id)} className={`px-4 py-1.5 text-xs font-semibold rounded-md transition-colors ${tab === id ? "bg-primary text-white" : "text-muted-foreground hover:text-foreground"}`}>{label}</button>
          ))}
        </div>
      )}

      {tab === "mine" && (
        <div className="space-y-5">
          {showRules && (
            <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setShowRules(false)}>
              <div className="bg-white border border-border rounded-2xl p-6 w-full max-w-lg shadow-xl max-h-[80vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
                <div className="flex items-center justify-between mb-5">
                  <div className="font-bold text-foreground font-display text-base">拓拓币积分规则</div>
                  <button onClick={() => setShowRules(false)} className="text-muted-foreground hover:text-foreground"><X size={18} /></button>
                </div>
                <div className="space-y-5">
                  <div>
                    <div className="font-semibold text-foreground text-sm flex items-center gap-2 mb-2"><Gift size={14} className="text-primary" />积分发放规则（第四条）</div>
                    <div className="space-y-2">
                      {[{ level: "中层及以上管理人员", quota: "1,000 币/月", c: "text-amber-700 bg-amber-50 border-amber-100" }, { level: "其他在岗员工", quota: "500 币/月", c: "text-slate-600 bg-slate-50 border-slate-100" }].map(r => (
                        <div key={r.level} className={`flex items-center justify-between p-3 rounded-lg border ${r.c} text-sm`}>
                          <span className="font-semibold">{r.level}</span><span className="font-mono font-bold">{r.quota}</span>
                        </div>
                      ))}
                      <div className="text-xs text-muted-foreground">每月初系统自动发放。特殊业务岗位可申请额外配额，经审批后获得。</div>
                    </div>
                  </div>
                  <div>
                    <div className="font-semibold text-foreground text-sm flex items-center gap-2 mb-2"><Trophy size={14} className="text-emerald-500" />知识贡献奖励（第五条）</div>
                    <div className="divide-y divide-border">
                      {[["上传原创有效行业报告、业务分析报告", "+10 币/份"], ["上传优质行业信息、市场动态、客户/竞品信息", "+8 币/份"], ["完善知识库目录、纠错旧资料、补充历史数据", "+5~10 币/项"], ["反馈AI应用bug或优化建议（采纳后）", "+5 币/条"], ["配合AI模型训练、标注训练数据", "+5~10 币/项"]].map(([t, r]) => (
                        <div key={t} className="flex items-center justify-between text-xs py-2">
                          <span className="text-muted-foreground">{t}</span>
                          <span className="font-mono text-emerald-600 font-semibold ml-2 flex-shrink-0">{r}</span>
                        </div>
                      ))}
                      <div className="text-xs text-muted-foreground pt-1.5">注：以上奖励不适用于各AI应用后台管理员操作。</div>
                    </div>
                  </div>
                  <div>
                    <div className="font-semibold text-foreground text-sm flex items-center gap-2 mb-2"><Coins size={14} className="text-primary" />消耗标准（第六条）</div>
                    <div className="divide-y divide-border">
                      {[{ task: "知识库检索、文档比对、智能合同录入与审查", cost: "免费", free: true }, { task: "情报速递中心及情报解读、普通翻译", cost: "免费", free: true }, { task: "调用大模型翻译外文贸易文件", cost: "5 币/份", free: false }, { task: "生成智能客商分析报告", cost: "10 币/份", free: false }, { task: "生成品种情报或智能研报", cost: "20 币/份", free: false }].map(r => (
                        <div key={r.task} className="flex items-center justify-between py-2">
                          <span className="text-sm text-foreground">{r.task}</span>
                          <span className={`text-xs font-mono font-semibold px-2 py-0.5 rounded flex-shrink-0 ml-2 ${r.free ? "text-emerald-600 bg-emerald-50" : "text-primary bg-primary/8"}`}>{r.cost}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
          <div className="bg-gradient-to-br from-primary to-blue-400 rounded-2xl p-6 text-white">
            <div className="flex flex-col sm:flex-row justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <div className="text-sm opacity-75">我的拓拓币余额</div>
                  <button onClick={() => setShowRules(true)} className="w-5 h-5 rounded-full border border-white/40 flex items-center justify-center text-white/70 hover:text-white hover:border-white transition-colors flex-shrink-0" title="查看积分规则">
                    <span className="text-xs font-bold leading-none">?</span>
                  </button>
                </div>
                <div className="text-5xl font-bold font-display">{user.balance.toLocaleString()}</div>
                <div className="text-xs opacity-75 mt-1">{user.dept} · {user.title} · 每月发放 {user.monthlyQuota} 币</div>
              </div>
              <div className="text-right">
                <div className="text-xs opacity-70">下次发放</div>
                <div className="text-2xl font-bold font-display mt-1">{user.monthlyQuota.toLocaleString()}</div>
                <div className="text-xs opacity-70 mt-0.5">2024年07月01日</div>
              </div>
            </div>
            <div className="grid grid-cols-3 mt-5 pt-4 border-t border-white/20">
              {[{ l: "本月配额", v: `+${user.monthlyQuota}` }, { l: "知识收益", v: "+26" }, { l: "已消耗", v: "-35" }].map((s, i) => (
                <div key={s.l} className={`text-center ${i > 0 ? "border-l border-white/20" : ""}`}>
                  <div className="text-xs opacity-70">{s.l}</div>
                  <div className="text-base font-bold font-mono mt-0.5">{s.v}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-border rounded-xl">
            <div className="flex items-center gap-2 font-bold text-foreground font-display p-4 border-b border-border text-sm"><History size={14} className="text-muted-foreground" />积分明细</div>
            <div className="divide-y divide-border">
              {MY_TXS.map(t => (
                <div key={t.id} className="flex items-center gap-3 px-4 py-3.5 hover:bg-muted/20 transition-colors">
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${t.type === "income" ? "bg-emerald-50" : "bg-rose-50"}`}>
                    {t.type === "income" ? <ArrowUpRight size={13} className="text-emerald-500" /> : <ArrowDownRight size={13} className="text-rose-500" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm text-foreground">{t.desc}</div>
                    <div className="text-xs text-muted-foreground font-mono mt-0.5">{t.date}</div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className={`text-sm font-mono font-semibold ${t.type === "income" ? "text-emerald-500" : "text-rose-500"}`}>{t.amount > 0 ? "+" : ""}{t.amount}</div>
                    <div className="text-xs text-muted-foreground font-mono">余额 {t.balance}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === "users" && role === "admin" && (
        <div className="space-y-4">
          <div className="bg-white border border-border rounded-xl overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  {["姓名", "部门", "级别", "月配额", "当前余额", "已消耗", "上传数", "手动补发"].map(h => (
                    <th key={h} className="text-left text-xs font-semibold text-muted-foreground px-4 py-3 whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((u, i) => (
                  <tr key={u.name} className={`hover:bg-muted/20 transition-colors ${i < filteredUsers.length - 1 ? "border-b border-border" : ""}`}>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary/60 to-blue-400 flex items-center justify-center text-white text-xs font-bold">{u.name[0]}</div>
                        <span className="text-sm font-medium text-foreground">{u.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{u.dept}</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${u.level === "中层" ? "bg-amber-50 text-amber-600 border border-amber-100" : "bg-muted text-muted-foreground"}`}>{u.level}</span>
                    </td>
                    <td className="px-4 py-3 text-sm font-mono text-primary font-semibold">{u.quota.toLocaleString()}</td>
                    <td className="px-4 py-3 text-sm font-mono font-semibold text-foreground">{u.balance.toLocaleString()}</td>
                    <td className="px-4 py-3 text-sm font-mono text-rose-500">-{u.used}</td>
                    <td className="px-4 py-3 text-sm font-mono text-muted-foreground">{u.uploads} 份</td>
                    <td className="px-4 py-3">
                      <div className="flex flex-col gap-1.5">
                        <div className="flex items-center gap-1.5">
                          <input
                            type="number" placeholder="数量"
                            value={grantAmounts[u.name] || ""}
                            onChange={e => setGrantAmounts(p => ({ ...p, [u.name]: e.target.value }))}
                            className="w-16 text-xs bg-muted border border-border rounded-md px-2 py-1 text-foreground outline-none focus:border-primary font-mono"
                          />
                          <button
                            onClick={() => handleGrant(u)}
                            className="text-xs px-2 py-1 bg-primary/8 text-primary hover:bg-primary hover:text-white rounded-md transition-colors font-semibold whitespace-nowrap"
                          >发放</button>
                        </div>
                        <input
                          type="text" placeholder="发放原因"
                          value={grantReasons[u.name] || ""}
                          onChange={e => setGrantReasons(p => ({ ...p, [u.name]: e.target.value }))}
                          className="w-full text-xs bg-muted border border-border rounded-md px-2 py-1 text-foreground outline-none focus:border-primary placeholder:text-muted-foreground"
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Grant history */}
          <div className="bg-white border border-border rounded-xl">
            <div className="flex items-center gap-2 px-5 py-3.5 border-b border-border">
              <History size={14} className="text-muted-foreground" />
              <span className="font-semibold text-foreground text-sm font-display">发放历史</span>
              <span className="text-xs text-muted-foreground ml-1">共 {grantHistory.length} 条</span>
            </div>
            {grantHistory.length === 0 ? (
              <div className="text-center py-8 text-sm text-muted-foreground">暂无发放记录</div>
            ) : (
              <div className="divide-y divide-border">
                {grantHistory.map(g => (
                  <div key={g.id} className="flex items-center gap-4 px-5 py-3.5 hover:bg-muted/20 transition-colors">
                    <div className="w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center flex-shrink-0">
                      <ArrowUpRight size={14} className="text-emerald-500" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-medium text-foreground">{g.name}</span>
                        <span className="text-xs text-muted-foreground">{g.dept}</span>
                        <span className="text-xs text-muted-foreground">·</span>
                        <span className="text-xs text-muted-foreground">{g.reason}</span>
                      </div>
                      <div className="text-xs text-muted-foreground font-mono mt-0.5">
                        操作人：{g.operator} · {g.date}
                      </div>
                    </div>
                    <div className="text-sm font-mono font-semibold text-emerald-500 flex-shrink-0">
                      +{g.amount.toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {tab === "requests" && role === "admin" && (
        <div className="space-y-3">
          {SPECIAL_REQS.map(req => {
            const action = reqActions[req.id];
            return (
              <div key={req.id} className="bg-white border border-border rounded-xl p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-foreground text-sm">{req.name}</span>
                      <StatusBadge status={(action || req.status) as DocStatus} />
                    </div>
                    <div className="text-sm text-muted-foreground">{req.reason}</div>
                    <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                      <span>申请时间：{req.date}</span>
                      <span className="text-primary font-semibold flex items-center gap-1"><Coins size={10} />申请额度：{req.amount.toLocaleString()} 拓拓币</span>
                    </div>
                  </div>
                  {!action && req.status === "pending" && (
                    <div className="flex gap-2 flex-shrink-0">
                      <button onClick={() => setReqActions(p => ({ ...p, [req.id]: "rejected" }))} className="text-xs px-3 py-1.5 border border-border rounded-lg text-muted-foreground hover:border-rose-300 hover:text-rose-600 transition-colors">驳回</button>
                      <button onClick={() => setReqActions(p => ({ ...p, [req.id]: "approved" }))} className="text-xs px-3 py-1.5 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-semibold">批准</button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ─── Knowledge Management View (管理员/知识管理员专属) ──────────────────────────

const REVIEWED_DOCS = ALL_DOCS.filter(d => d.status !== "pending").map(d => ({
  ...d,
  reviewedBy: d.status === "approved" ? "李明" : "陈思雨",
  reviewedAt: d.date.split(" ")[0],
  reviewNote: d.status === "approved" ? "内容完整，信息来源可靠，审核通过" : "文档格式不规范，内容需补充完善后重新提交",
}));

function KnowledgeMgmtView({ role }: { role: Role }) {
  const [mgmtTab, setMgmtTab] = useState<"pending" | "history" | "stats">("pending");
  const [reviewActions, setReviewActions] = useState<Record<string, "approved" | "rejected">>({});
  const pendingDocs = ALL_DOCS.filter(d => d.status === "pending");

  const statItems = [
    { label: "知识文档总量", value: "1,897", sub: "本月新增 63 份", color: "text-primary bg-primary/8 border-primary/15" },
    { label: "待审核",       value: String(pendingDocs.length), sub: "请尽快处理",    color: "text-amber-600 bg-amber-50 border-amber-100" },
    { label: "本月审核通过", value: "38",   sub: "驳回 4 份",     color: "text-emerald-600 bg-emerald-50 border-emerald-100" },
    { label: "贡献员工数",   value: "127",  sub: "较上月 +12人",  color: "text-violet-600 bg-violet-50 border-violet-100" },
  ];

  const categoryStats = [
    { name: "品种研究",   count: 387, pct: 20 },
    { name: "市场情报",   count: 291, pct: 15 },
    { name: "企业管理",   count: 384, pct: 20 },
    { name: "风险合规",   count: 218, pct: 11 },
    { name: "客商管理",   count: 198, pct: 10 },
    { name: "合同法务",   count: 142, pct: 7  },
    { name: "物流仓储",   count: 103, pct: 5  },
    { name: "数字化支持", count: 174, pct: 9  },
  ];

  return (
    <div className="p-5 space-y-5 h-full overflow-y-auto [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:transparent [&::-webkit-scrollbar-thumb]:bg-border [&::-webkit-scrollbar-thumb]:rounded-full">
      {/* Tabs */}
      <div className="flex items-center gap-1 bg-white border border-border rounded-lg p-1 w-fit">
        {([["pending", "待审核", pendingDocs.length], ["history", "审核历史", 0], ["stats", "知识统计", 0]] as const).map(([id, label, badge]) => (
          <button key={id} onClick={() => setMgmtTab(id)}
            className={`flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold rounded-md transition-colors ${mgmtTab === id ? "bg-primary text-white" : "text-muted-foreground hover:text-foreground"}`}>
            {label}
            {badge > 0 && <span className="w-4 h-4 rounded-full bg-amber-500 text-white text-xs flex items-center justify-center font-mono leading-none">{badge}</span>}
          </button>
        ))}
      </div>

      {/* 待审核 */}
      {mgmtTab === "pending" && (
        <div className="space-y-3 max-w-3xl">
          {pendingDocs.length === 0 && <div className="text-center py-16 text-muted-foreground text-sm">暂无待审核文档</div>}
          {pendingDocs.map(doc => {
            const action = reviewActions[doc.id];
            const folder = FOLDERS.find(f => f.id === doc.folder);
            return (
              <div key={doc.id} className="bg-white border border-border rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-amber-50 flex items-center justify-center flex-shrink-0"><FileText size={15} className="text-amber-500" /></div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-foreground text-sm">{doc.title}</div>
                    <div className="flex flex-wrap gap-x-3 mt-1 text-xs text-muted-foreground">
                      <span>上传人：{doc.author}</span>
                      <span>分类：{folder?.name}</span>
                      <span>类型：{doc.type}</span>
                      <span className="font-mono">{doc.date}</span>
                      <span>{doc.size}</span>
                    </div>
                    <div className="mt-1.5 text-xs">预计奖励：<span className="text-primary font-semibold font-mono">+{doc.coins} 拓拓币</span></div>
                    {doc.desc && <div className="mt-1 text-xs text-muted-foreground line-clamp-1">{doc.desc}</div>}
                  </div>
                  <div className="flex-shrink-0">
                    {action ? (
                      <span className={`text-xs px-2.5 py-1 rounded-lg font-semibold ${action === "approved" ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"}`}>
                        {action === "approved" ? "✓ 已通过" : "✗ 已驳回"}
                      </span>
                    ) : (
                      <div className="flex gap-2">
                        <button onClick={() => setReviewActions(p => ({ ...p, [doc.id]: "rejected" }))} className="text-xs px-3 py-1.5 border border-border rounded-lg text-muted-foreground hover:border-rose-200 hover:text-rose-600 hover:bg-rose-50 transition-colors">驳回</button>
                        <button onClick={() => setReviewActions(p => ({ ...p, [doc.id]: "approved" }))} className="text-xs px-3 py-1.5 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-semibold">通过</button>
                      </div>
                    )}
                  </div>
                </div>
                {!action && (
                  <div className="mt-3 pt-3 border-t border-border">
                    <textarea placeholder="审核意见（选填，审核通过或驳回后将通知上传人）" rows={2} className="w-full text-xs bg-muted border border-border rounded-lg px-3 py-2 text-foreground placeholder:text-muted-foreground outline-none focus:border-primary resize-none transition-colors" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* 审核历史 */}
      {mgmtTab === "history" && (
        <div className="bg-white border border-border rounded-xl overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                {["文档名称", "上传人", "分类", "审核人", "审核时间", "状态", "审核意见"].map(h => (
                  <th key={h} className="text-left text-xs font-semibold text-muted-foreground px-4 py-3 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {REVIEWED_DOCS.map((doc, i) => (
                <tr key={doc.id} className={`hover:bg-muted/20 transition-colors ${i < REVIEWED_DOCS.length - 1 ? "border-b border-border" : ""}`}>
                  <td className="px-4 py-3">
                    <div className="text-sm font-medium text-foreground line-clamp-1 max-w-[200px]">{doc.title}</div>
                  </td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">{doc.author}</td>
                  <td className="px-4 py-3">
                    <span className="text-xs px-2 py-0.5 bg-muted rounded text-muted-foreground">{FOLDERS.find(f => f.id === doc.folder)?.name}</span>
                  </td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">{doc.reviewedBy}</td>
                  <td className="px-4 py-3 text-xs text-muted-foreground font-mono">{doc.reviewedAt}</td>
                  <td className="px-4 py-3"><StatusBadge status={doc.status} /></td>
                  <td className="px-4 py-3 text-xs text-muted-foreground max-w-[160px] line-clamp-1">{doc.reviewNote}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* 知识统计 */}
      {mgmtTab === "stats" && (
        <div className="space-y-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {statItems.map(s => (
              <div key={s.label} className={`p-4 rounded-xl border ${s.color}`}>
                <div className="text-2xl font-bold font-display">{s.value}</div>
                <div className="text-xs font-semibold mt-0.5">{s.label}</div>
                <div className="text-xs opacity-70 mt-0.5">{s.sub}</div>
              </div>
            ))}
          </div>
          <div className="bg-white border border-border rounded-xl p-5">
            <div className="font-semibold text-foreground text-sm mb-4">各知识库文档分布</div>
            <div className="space-y-3">
              {categoryStats.map(c => (
                <div key={c.name} className="flex items-center gap-3">
                  <div className="w-20 text-xs text-muted-foreground text-right flex-shrink-0">{c.name}</div>
                  <div className="flex-1 bg-muted rounded-full h-2 overflow-hidden">
                    <div className="bg-primary h-full rounded-full transition-all" style={{ width: `${c.pct * 5}%` }} />
                  </div>
                  <div className="w-16 text-xs font-mono text-muted-foreground">{c.count} 份</div>
                  <div className="w-8 text-xs font-mono text-primary text-right">{c.pct}%</div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white border border-border rounded-xl p-5">
            <div className="font-semibold text-foreground text-sm mb-4">贡献排行榜（本月）</div>
            <div className="space-y-2">
              {[
                { rank: 1, name: "陈思雨", dept: "研究中心",       uploads: 8, coins: 76 },
                { rank: 2, name: "赵磊",   dept: "粮食事业部",     uploads: 6, coins: 58 },
                { rank: 3, name: "孙志远", dept: "风险管理部",     uploads: 5, coins: 50 },
                { rank: 4, name: "刘建国", dept: "油脂油料事业部", uploads: 4, coins: 34 },
                { rank: 5, name: "张海涛", dept: "物流仓储部",     uploads: 3, coins: 24 },
              ].map(u => (
                <div key={u.name} className="flex items-center gap-3 py-2 border-b border-border last:border-0">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${u.rank <= 3 ? "bg-primary text-white" : "bg-muted text-muted-foreground"}`}>{u.rank}</div>
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary/60 to-blue-400 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">{u.name[0]}</div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-foreground">{u.name}</div>
                    <div className="text-xs text-muted-foreground">{u.dept}</div>
                  </div>
                  <div className="text-xs text-muted-foreground">{u.uploads} 份上传</div>
                  <div className="text-xs font-mono text-emerald-600 font-semibold">+{u.coins} 币</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


// ─────── Coins Management View (管理员专用) ───────

function CoinsMgmtView({ role, user }: { role: Role; user: typeof ROLES[0] }) {
  const [mgmtTab, setMgmtTab] = useState<"quota" | "requests" | "history">("quota");
  const [grantAmounts, setGrantAmounts] = useState<Record<string, string>>({});
  const [grantReasons, setGrantReasons] = useState<Record<string, string>>({});
  const [grantHistory, setGrantHistory] = useState<GrantRecord[]>(INIT_GRANT_HISTORY);
  const [reqActions, setReqActions] = useState<Record<string, "approved" | "rejected">>({});
  const [searchText, setSearchText] = useState("");
  const [deptFilter, setDeptFilter] = useState("");
  const [levelFilter, setLevelFilter] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 20;
  const [confirmGrant, setConfirmGrant] = useState<{ user: typeof ADMIN_USERS[0]; amount: number; reason: string } | null>(null);

  const handleGrant = (u: typeof ADMIN_USERS[0]) => {
    const amount = parseInt(grantAmounts[u.name] || "0");
    if (!amount || amount <= 0) return;
    const record: GrantRecord = {
      id: `g${Date.now()}`,
      name: u.name, dept: u.dept, amount,
      reason: grantReasons[u.name] || "管理员手动补发",
      operator: user.name,
      date: new Date().toLocaleString("zh-CN", { year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" }),
    };
    setGrantHistory(h => [record, ...h]);
    setGrantAmounts(p => ({ ...p, [u.name]: "" }));
    setGrantReasons(p => ({ ...p, [u.name]: "" }));
  };

  const handleConfirmGrant = () => {
    if (!confirmGrant) return;
    const { user: u, amount, reason } = confirmGrant;
    const record: GrantRecord = {
      id: `g${Date.now()}`,
      name: u.name, dept: u.dept, amount,
      reason: reason,
      operator: user.name,
      date: new Date().toLocaleString("zh-CN", { year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" }),
    };
    setGrantHistory(h => [record, ...h]);
    setGrantAmounts(p => ({ ...p, [u.name]: "" }));
    setGrantReasons(p => ({ ...p, [u.name]: "" }));
    setConfirmGrant(null);
  };

  const uniqueDepts = [...new Set(ADMIN_USERS.map(u => u.dept))];
  const filteredUsers = ADMIN_USERS.filter(u => {
    const matchSearch = !searchText || u.name.includes(searchText) || u.dept.includes(searchText);
    const matchDept = !deptFilter || u.dept === deptFilter;
    const matchLevel = !levelFilter || u.level === levelFilter;
    return matchSearch && matchDept && matchLevel;
  });
  const pageCount = Math.max(1, Math.ceil(filteredUsers.length / pageSize));
  const safePage = Math.min(page, pageCount);
  const paginatedUsers = filteredUsers.slice((safePage - 1) * pageSize, safePage * pageSize);
  const quotaStatItems = [
    { label: "用户总数",       value: String(ADMIN_USERS.length), sub: "已分配个人月配额", color: "text-primary bg-primary/8 border-primary/15" },
    { label: "月配额总计",     value: ADMIN_USERS.reduce((s, u) => s + u.quota, 0).toLocaleString(), sub: "当前余额为" + user.balance.toLocaleString(), color: "text-blue-600 bg-blue-50 border-blue-100" },
    { label: "本月已发放",     value: "8,460", sub: "昨日新增 500 币",   color: "text-emerald-600 bg-emerald-50 border-emerald-100" },
    { label: "待审特殊申请",  value: String(SPECIAL_REQS.filter(r => r.status === "pending").length), sub: "请尽快处理",      color: "text-amber-600 bg-amber-50 border-amber-100" },
  ];

  return (
    <div className="p-5 space-y-5 h-full overflow-y-auto [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:transparent [&::-webkit-scrollbar-thumb]:bg-border [&::-webkit-scrollbar-thumb]:rounded-full">
      {/* Tabs */}
      <div className="flex items-center gap-1 bg-white border border-border rounded-lg p-1 w-fit">
        {([
          ["quota", "用户配额管理", 0],
          ["requests", "特殊申请", SPECIAL_REQS.filter(r => r.status === "pending").length],
          ["history", "发放历史", 0],
        ] as const).map(([id, label, badge]) => (
          <button key={id} onClick={() => setMgmtTab(id)}
            className={`flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold rounded-md transition-colors ${mgmtTab === id ? "bg-primary text-white" : "text-muted-foreground hover:text-foreground"}`}>
            {label}
            {badge > 0 && <span className="w-4 h-4 rounded-full bg-amber-500 text-white text-xs flex items-center justify-center font-mono leading-none">{badge}</span>}
          </button>
        ))}
      </div>

      {/* Stats overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {quotaStatItems.map(s => (
          <div key={s.label} className={`p-4 rounded-xl border flex flex-col justify-between min-h-[5.5rem] ${s.color}`}>
            <div className="text-2xl font-bold font-display leading-none">{s.value}</div>
            <div>
              <div className="text-xs font-semibold mt-1">{s.label}</div>
              <div className="text-xs opacity-70 mt-0.5">{s.sub}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Quota Management Tab */}
      {mgmtTab === "quota" && (
        <div className="space-y-4">
          <div className="bg-white border border-border rounded-xl overflow-hidden">
            <div className="p-4 border-b border-border">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <span className="font-semibold text-foreground text-sm font-display">用户配额管理</span>
                  <span className="text-xs text-muted-foreground ml-2">管理员可手动补发拓拓币给用户</span>
                </div>
                <div className="text-xs text-muted-foreground">共{ADMIN_USERS.length}人，当前筛选{filteredUsers.length}人</div>
              </div>
              {/* Filters */}
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5 bg-muted border border-border rounded-lg px-3 py-1.5 flex-1">
                  <Search size={13} className="text-muted-foreground flex-shrink-0" />
                  <input value={searchText} onChange={e => { setSearchText(e.target.value); setPage(1); }}
                    placeholder="搜索姓名或部门"
                    className="bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none w-full" />
                  {searchText && <button onClick={() => { setSearchText(""); setPage(1); }} className="text-muted-foreground hover:text-foreground"><X size={13} /></button>}
                </div>
                <select value={deptFilter} onChange={e => { setDeptFilter(e.target.value); setPage(1); }}
                  className="bg-muted border border-border rounded-lg px-3 py-1.5 text-xs text-foreground outline-none focus:border-primary">
                  <option value="">全部部门</option>
                  {uniqueDepts.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
                <select value={levelFilter} onChange={e => { setLevelFilter(e.target.value); setPage(1); }}
                  className="bg-muted border border-border rounded-lg px-3 py-1.5 text-xs text-foreground outline-none focus:border-primary">
                  <option value="">全部级别</option>
                  <option value="普通">普通</option>
                  <option value="中层">中层</option>
                </select>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-muted/30">
                    {["姓名", "部门", "级别", "月配额", "当前余额", "已消耗", "上传数", "手动补发"].map(h => (
                      <th key={h} className="text-left text-xs font-semibold text-muted-foreground px-4 py-3 whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {paginatedUsers.map((u, i) => (
                    <tr key={u.name} className={`hover:bg-muted/20 transition-colors ${i < ADMIN_USERS.length - 1 ? "border-b border-border" : ""}`}>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary/60 to-blue-400 flex items-center justify-center text-white text-xs font-bold">{u.name[0]}</div>
                          <span className="text-sm font-medium text-foreground">{u.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-muted-foreground whitespace-nowrap">{u.dept}</td>
                      <td className="px-4 py-3">
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${u.level === "中层" ? "bg-amber-50 text-amber-600 border border-amber-100" : "bg-muted text-muted-foreground"}`}>{u.level}</span>
                      </td>
                      <td className="px-4 py-3 text-sm font-mono text-primary font-semibold">{u.quota.toLocaleString()}</td>
                      <td className="px-4 py-3 text-sm font-mono font-semibold text-foreground">{u.balance.toLocaleString()}</td>
                      <td className="px-4 py-3 text-sm font-mono text-rose-500">-{u.used}</td>
                      <td className="px-4 py-3 text-sm font-mono text-muted-foreground">{u.uploads} 份</td>
                      <td className="px-4 py-3">
                        <div className="flex flex-col gap-1.5 min-w-[140px]">
                          <div className="flex items-center gap-1.5">
                            <input type="number" placeholder="数量"
                              value={grantAmounts[u.name] || ""}
                              onChange={e => setGrantAmounts(p => ({ ...p, [u.name]: e.target.value }))}
                              className="w-16 text-xs bg-muted border border-border rounded-md px-2 py-1 text-foreground outline-none focus:border-primary font-mono" />
                            <button onClick={() => { const amt = parseInt(grantAmounts[u.name] || "0"); if (!amt || amt <= 0) return; setConfirmGrant({ user: u, amount: amt, reason: grantReasons[u.name] || "管理员手动补发" }); }}
                              className="text-xs px-2.5 py-1 bg-primary text-white hover:bg-primary/90 rounded-md transition-colors font-semibold whitespace-nowrap">发放</button>
                          </div>
                          <input type="text" placeholder="发放原因"
                            value={grantReasons[u.name] || ""}
                            onChange={e => setGrantReasons(p => ({ ...p, [u.name]: e.target.value }))}
                            className="w-full text-xs bg-muted border border-border rounded-md px-2 py-1 text-foreground outline-none focus:border-primary placeholder:text-muted-foreground" />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          {/* Pagination */}
          <div className="flex items-center justify-between px-4 py-3 border-t border-border bg-muted/10">
            <div className="text-xs text-muted-foreground">
              共 {filteredUsers.length} 人，第 {safePage}/{pageCount} 页
            </div>
            <div className="flex items-center gap-1">
              <button onClick={() => { setPage(1); }} disabled={safePage <= 1}
                className="px-2.5 py-1 text-xs rounded-md border border-border bg-white text-muted-foreground hover:bg-muted disabled:opacity-30 disabled:cursor-not-allowed transition-colors">
                首页
              </button>
              <button onClick={() => { setPage(p => Math.max(1, p - 1)); }} disabled={safePage <= 1}
                className="px-2.5 py-1 text-xs rounded-md border border-border bg-white text-muted-foreground hover:bg-muted disabled:opacity-30 disabled:cursor-not-allowed transition-colors">
                上一页
              </button>
              {Array.from({ length: Math.min(7, pageCount) }, (_, i) => {
                const half = Math.floor(7 / 2);
                const sp = Math.max(1, Math.min(safePage - half, pageCount - 6));
                const p = sp + i;
                if (p > pageCount) return null;
                return (
                  <button key={p} onClick={() => { setPage(p); }}
                    className={`px-2.5 py-1 text-xs rounded-md border transition-colors ${
                      p === safePage
                        ? "bg-primary text-white border-primary"
                        : "border-border bg-white text-muted-foreground hover:bg-muted"
                    }`}>
                    {p}
                  </button>
                );
              })}
              <button onClick={() => { setPage(p => Math.min(pageCount, p + 1)); }} disabled={safePage >= pageCount}
                className="px-2.5 py-1 text-xs rounded-md border border-border bg-white text-muted-foreground hover:bg-muted disabled:opacity-30 disabled:cursor-not-allowed transition-colors">
                下一页
              </button>
              <button onClick={() => { setPage(pageCount); }} disabled={safePage >= pageCount}
                className="px-2.5 py-1 text-xs rounded-md border border-border bg-white text-muted-foreground hover:bg-muted disabled:opacity-30 disabled:cursor-not-allowed transition-colors">
                末页
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Special Requests Tab */}
      {mgmtTab === "requests" && (
        <div className="space-y-3">
          <div className="bg-white border border-border rounded-xl p-4 space-y-3">
            <div className="font-semibold text-foreground text-sm font-display">特殊配额申请</div>
            {SPECIAL_REQS.filter(r => reqActions[r.id] !== "rejected").map(req => {
              const action = reqActions[req.id];
              return (
                <div key={req.id} className="border border-border rounded-xl p-4 hover:border-primary/20 transition-colors">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-foreground text-sm">{req.name}</span>
                        <StatusBadge status={(action || req.status) as DocStatus} />
                      </div>
                      <div className="text-sm text-muted-foreground">{req.reason}</div>
                      <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                        <span>申请时间：{req.date}</span>
                        <span className="text-primary font-semibold flex items-center gap-1"><Coins size={10} />申请额度：{req.amount.toLocaleString()} 拓拓币</span>
                      </div>
                    </div>
                    {!action && req.status === "pending" && (
                      <div className="flex gap-2 flex-shrink-0">
                        <button onClick={() => setReqActions(p => ({ ...p, [req.id]: "rejected" }))}
                          className="text-xs px-3 py-1.5 border border-border rounded-lg text-muted-foreground hover:border-rose-300 hover:text-rose-600 transition-colors">驳回</button>
                        <button onClick={() => setReqActions(p => ({ ...p, [req.id]: "approved" }))}
                          className="text-xs px-3 py-1.5 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-semibold">批准</button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
            {SPECIAL_REQS.length === 0 && (
              <div className="text-center py-8 text-sm text-muted-foreground">暂无特殊申请</div>
            )}
          </div>
        </div>
      )}

      {/* Grant History Tab */}
      {mgmtTab === "history" && (
        <div className="bg-white border border-border rounded-xl overflow-hidden">
          <div className="flex items-center gap-2 px-5 py-3.5 border-b border-border">
            <History size={14} className="text-muted-foreground" />
            <span className="font-semibold text-foreground text-sm font-display">发放历史</span>
            <span className="text-xs text-muted-foreground ml-1">{grantHistory.length}条</span>
          </div>
          {grantHistory.length === 0 ? (
            <div className="text-center py-8 text-sm text-muted-foreground">暂无发放记录</div>
          ) : (
            <div className="divide-y divide-border">
              {grantHistory.map(g => (
                <div key={g.id} className="flex items-center gap-4 px-5 py-3.5 hover:bg-muted/20 transition-colors">
                  <div className="w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center flex-shrink-0">
                    <ArrowUpRight size={14} className="text-emerald-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-medium text-foreground">{g.name}</span>
                      <span className="text-xs text-muted-foreground">{g.dept}</span>
                      <span className="text-xs text-muted-foreground">路</span>
                      <span className="text-xs text-muted-foreground">{g.reason}</span>
                    </div>
                    <div className="text-xs text-muted-foreground font-mono mt-0.5">
                      操作人：{g.operator} 路 {g.date}
                    </div>
                  </div>
                  <div className="text-sm font-mono font-semibold text-emerald-500 flex-shrink-0">
                    +{g.amount.toLocaleString()}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {confirmGrant && (
            <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-[60] flex items-center justify-center p-4" onClick={() => setConfirmGrant(null)}>
              <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6" onClick={e => e.stopPropagation()}>
                <div className="text-center mb-4">
                  <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center mx-auto mb-3">
                    <Coins size={24} className="text-amber-600" />
                  </div>
                  <h3 className="text-lg font-display font-bold text-foreground">确认发放</h3>
                  <p className="text-sm text-muted-foreground mt-1">请确认以下发放信息</p>
                </div>
                <div className="bg-muted/30 rounded-xl p-4 mb-4 space-y-2.5 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">发放对象</span>
                    <span className="font-semibold text-foreground">{confirmGrant.user.name}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">所属部门</span>
                    <span className="text-foreground">{confirmGrant.user.dept}</span>
                  </div>
                  <div className="border-t border-border pt-2.5 flex items-center justify-between">
                    <span className="text-muted-foreground">发放数量</span>
                    <span className="font-semibold text-primary text-lg">{confirmGrant.amount.toLocaleString()} 拓拓币</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">发放原因</span>
                    <span className="text-foreground text-right max-w-[180px] truncate" title={confirmGrant.reason}>{confirmGrant.reason}</span>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button onClick={() => setConfirmGrant(null)}
                    className="flex-1 px-4 py-2.5 text-sm font-semibold rounded-xl border border-border text-muted-foreground hover:bg-muted transition-colors">
                    取消
                  </button>
                  <button onClick={() => { handleConfirmGrant(); }}
                    className="flex-1 px-4 py-2.5 text-sm font-semibold rounded-xl bg-primary text-white hover:bg-primary/90 transition-colors">
                    确认发放
                  </button>
                </div>
              </div>
            </div>
          )}
    </div>
  );
}


// ─── Main App ─────────────────────────────────────────────────────────────────

const NAV = [
  { id: "home",      label: "首页",   icon: <Home size={16} /> },
  { id: "knowledge", label: "知识中心", icon: <BookOpen size={16} /> },
  { id: "coins",     label: "我的拓拓币",  icon: <Coins size={16} /> },
];

const PAGE_META: Record<string, { title: string; sub: string }> = {
  home:      { title: "工作台",   sub: "欢迎使用浙商中拓知识中台" },
  knowledge: { title: "知识管理", sub: "品种研究 · 市场情报 · 客商档案 · 合同法务 · 物流仓储" },
  mgmt:      { title: "知识管理后台", sub: "待审核 · 审核历史 · 知识统计" },
  coinmgmt:  { title: "拓拓币管理", sub: "配额发放、用户管理与特殊申请审批" },
  coins:     { title: "拓拓币",   sub: "积分发放、获取、消耗与流水管理" },
};

export default function App() {
  const [activeNav, setActiveNav] = useState("home");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeRole, setActiveRole] = useState<Role>("user");
  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const [initialFolder, setInitialFolder] = useState<string | undefined>(undefined);

  const navTo = (id: string, folder?: string) => {
    setActiveNav(id);
    setInitialFolder(folder);
  };

  const user = ROLES.find(r => r.id === activeRole)!;
  const page = PAGE_META[activeNav];
  const pendingCount = ALL_DOCS.filter(d => d.status === "pending").length;
  const isKnowledge = activeNav === "knowledge";

  return (
    <div className="flex h-screen bg-background overflow-hidden font-body">
      {sidebarOpen && <div className="fixed inset-0 bg-black/30 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      {/* Sidebar */}
      <aside className={`fixed lg:relative inset-y-0 left-0 z-50 w-40 flex flex-col bg-sidebar border-r border-sidebar-border transition-transform duration-300 ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}>
        <div className="px-3 py-4 border-b border-sidebar-border">
          <div className="flex items-center gap-2">
            <img src={logoImg} alt="浙商中拓" className="w-10 h-10 object-contain flex-shrink-0" />
            <div className="min-w-0">
            </div>
          </div>
        </div>

        <nav className="flex-1 px-2 py-2 space-y-0.5 overflow-y-auto">
          {[
            ...NAV,
            ...(activeRole !== "user" ? [{ id: "mgmt", label: "知识管理", icon: <Settings size={16} /> }] : []),
          ...(activeRole === "admin" ? [{ id: "coinmgmt", label: "拓拓币管理", icon: <Coins size={16} /> }] : []),
          ].map(item => {
            const badge = item.id === "mgmt" ? pendingCount : item.id === "coinmgmt" ? SPECIAL_REQS.filter(r => r.status === "pending").length : 0;
            return (
              <button key={item.id} onClick={() => { setActiveNav(item.id); setSidebarOpen(false); }}
                className={`w-full flex items-center gap-2 px-2 py-2 rounded-lg text-xs transition-colors ${activeNav === item.id ? "bg-primary/10 text-primary font-semibold" : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"}`}>
                {item.icon}
                <span className="flex-1 text-left">{item.label}</span>
                {badge > 0 && <span className="w-4 h-4 rounded-full bg-amber-500 text-white text-xs flex items-center justify-center font-mono leading-none">{badge}</span>}
              </button>
            );
          })}
        </nav>

        <div className="px-2 py-3 border-t border-sidebar-border">
          <div className="relative">
            <button onClick={() => setShowRoleMenu(!showRoleMenu)} className="w-full flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-sidebar-accent transition-colors">
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary to-blue-400 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">{user.name[0]}</div>
              <div className="flex-1 min-w-0 text-left">
                <div className="text-xs font-semibold text-foreground truncate">{user.name}</div>
                <div className="text-xs text-muted-foreground truncate" style={{fontSize:"10px"}}>{user.title}</div>
              </div>
              {showRoleMenu ? <ChevronUp size={11} className="text-muted-foreground flex-shrink-0" /> : <ChevronDown size={11} className="text-muted-foreground flex-shrink-0" />}
            </button>
            {showRoleMenu && (
              <div className="absolute bottom-full left-0 right-0 mb-1 bg-white border border-border rounded-xl shadow-lg overflow-hidden z-10">
                <div className="px-3 py-2 text-xs font-semibold text-muted-foreground border-b border-border">切换角色（演示）</div>
                {ROLES.map(r => (
                  <button key={r.id} onClick={() => { setActiveRole(r.id); setShowRoleMenu(false); }}
                    className={`w-full flex items-center gap-2 px-3 py-2 hover:bg-muted/50 transition-colors ${activeRole === r.id ? "bg-primary/5" : ""}`}>
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary/70 to-blue-400 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">{r.name[0]}</div>
                    <div className="flex-1 text-left min-w-0">
                      <div className="text-xs font-medium text-foreground truncate">{r.name}</div>
                      <div className="text-xs text-muted-foreground truncate">{r.label}</div>
                    </div>
                    {activeRole === r.id && <CheckCircle2 size={12} className="text-primary flex-shrink-0" />}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">

        <div className="flex-1 overflow-hidden">
          {isKnowledge ? (
            <KnowledgeView role={activeRole} user={user} initialFolder={initialFolder} />
          ) : activeNav === "mgmt" ? (
            <KnowledgeMgmtView role={activeRole} />
          ) : activeNav === "coinmgmt" ? (
            <CoinsMgmtView role={activeRole} user={user} />
          ) : (
            <div className="h-full overflow-y-auto p-5 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:transparent [&::-webkit-scrollbar-thumb]:bg-border [&::-webkit-scrollbar-thumb]:rounded-full">
              {activeNav === "home"  && <HomeView role={activeRole} user={user} onNav={navTo} />}
              {activeNav === "coins" && <CoinsView role={activeRole} user={user} />}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
