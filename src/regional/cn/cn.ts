import { Fyo } from 'fyo';

export async function createChineseRecords(fyo: Fyo) {
  await createTaxes(fyo);
}

async function createTaxes(fyo: Fyo) {
  const taxes: { name: string; details: { account: string; rate: number }[] }[] =
    [
      {
        name: '增值税 - 销项 - 信息技术服务 6%',
        details: [
          {
            account: '应交增值税 — 销项税额',
            rate: 6,
          },
        ],
      },
      {
        name: '增值税 - 销项 - 广告服务 6%',
        details: [
          {
            account: '应交增值税 — 销项税额',
            rate: 6,
          },
        ],
      },
      {
        name: '文化事业建设费 3%',
        details: [
          {
            account: '应交文化事业建设费',
            rate: 3,
          },
        ],
      },
      {
        name: '增值税 - 进项 - 信息技术服务 6%',
        details: [
          {
            account: '应交增值税 — 进项税额',
            rate: 6,
          },
        ],
      },
      {
        name: '增值税 - 进项 - 货物 13%',
        details: [
          {
            account: '应交增值税 — 进项税额',
            rate: 13,
          },
        ],
      },
      {
        name: '增值税 - 进项 - 不动产租赁 9%',
        details: [
          {
            account: '应交增值税 — 进项税额',
            rate: 9,
          },
        ],
      },
    ];

  const desiredNames = new Set(taxes.map((t) => t.name));
  const existing = (await fyo.db.getAllRaw('Tax', {
    fields: ['name'],
  })) as { name: string }[];

  for (const { name } of existing) {
    if (desiredNames.has(name)) {
      await fyo.db.delete('Tax', name);
      continue;
    }

    if (isKnownNonChinaTemplateTax(name)) {
      await fyo.db.delete('Tax', name);
    }
  }

  for (const tax of taxes) {
    const doc = fyo.doc.getNewDoc('Tax', {
      name: tax.name,
      details: tax.details,
    });
    await doc.sync();
  }
}

function isKnownNonChinaTemplateTax(name: string): boolean {
  if (name.startsWith('GST-')) {
    return true;
  }

  if (name.startsWith('IGST-')) {
    return true;
  }

  if (name.startsWith('Exempt-')) {
    return true;
  }

  return false;
}
