import { DateTime } from 'luxon';

// prettier-ignore
export const partyPurchaseItemMap: Record<string, string[]> = {
  '阿里云计算有限公司': [
    'SaaS 订阅服务',
    'AI 技术服务 / 模型调用',
    '云服务器资源包',
    'CDN / 带宽服务',
  ],
  '外包开发团队（上海）': ['定制开发 / 实施服务'],
  '字节跳动广告平台': ['广告发布 / 代理服务', '广告投放服务'],
  '北京写字楼物业管理有限公司': ['办公室租赁', '办公室保洁'],
  '国家电网（北京）': ['电费'],
  '小米科技有限公司': ['电脑 / 办公设备'],
};

export const purchaseItemPartyMap: Record<string, string> = Object.keys(
  partyPurchaseItemMap
).reduce((acc, party) => {
  for (const item of partyPurchaseItemMap[party]) {
    acc[item] = party;
  }
  return acc;
}, {} as Record<string, string>);

export const flow = [
  0.35, // Jan
  0.25, // Feb
  0.15, // Mar
  0.15, // Apr
  0.25, // May
  0.05, // Jun
  0.05, // Jul
  0.15, // Aug
  0.25, // Sep
  0.35, // Oct
  0.45, // Nov
  0.55, // Dec
];
export function getFlowConstant(months: number) {
  // Jan to December
  const d = DateTime.now().minus({ months });
  return flow[d.month - 1];
}

export function getRandomDates(count: number, months: number): Date[] {
  /**
   * Returns `count` number of dates for a month, `months` back from the
   * current date.
   */
  let endDate = DateTime.now();
  if (months !== 0) {
    const back = endDate.minus({ months });
    endDate = DateTime.local(back.year, back.month, back.daysInMonth);
  }

  const dates: Date[] = [];
  for (let i = 0; i < count; i++) {
    const day = Math.ceil(endDate.day * Math.random());
    const date = DateTime.local(endDate.year, endDate.month, day);
    dates.push(date.toJSDate());
  }

  return dates;
}
