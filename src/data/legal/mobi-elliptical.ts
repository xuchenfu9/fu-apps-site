import { createLegalDocuments } from "./factory";

export const mobiEllipticalLegal = createLegalDocuments({
  slug: "mobi-elliptical",
  names: { "zh-Hans": "椭圆机训练" },
  contentKinds: {
    "zh-Hans": "设备标识、蓝牙设备回传数据、踏频、有效训练时间、设备阻力、设备提供的心率、训练记录、选填的身高和体重，以及训练方案"
  },
  email: "fxcpxs@163.com",
  operator: "独立开发者",
  permissions: [],
  usesICloud: false,
  usesStoreKit: false,
  updatedAt: "2026-11-28",
  localSharing: {
    "zh-Hans": "蓝牙用于搜索、连接和训练时与兼容椭圆机交换数据。手机与 Apple Watch 可通过系统连接同步训练方案。无需注册账号。您可以在“设置 → Apple 健康”选择保存椭圆机训练及有效时间。手机端不申请读取健康资料，也不写入活动能量或距离。Apple Watch 可经单独授权读取本次运动的心率和活动能量，并保存运动及活动能量。您可在系统中修改这些权限。拒绝权限不影响手机蓝牙训练及本机记录。"
  },
  purchaseDetails: {
    "zh-Hans": "计划在中国区以 ¥12 一次性付费下载，不提供订阅或应用内购买；最终价格、付款和退款以 App Store 显示及 Apple 规则为准。"
  },
  retentionDetails: {
    "zh-Hans": "训练记录、选填的身体数据和训练方案默认保存在本机。您可以在 App 内管理设备和训练记录。卸载应用可能移除本机数据。Apple 健康中的记录可在系统健康 App 管理。"
  },
  hasPurchases: false
});
