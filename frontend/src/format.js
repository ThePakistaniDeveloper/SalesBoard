// Full money format, e.g. $2,297,200.86 or -$5.00
export const money = (n) =>
  n.toLocaleString('en-US', { style: 'currency', currency: 'USD' })

// Short money format for chart axes, e.g. $20K
export const shortMoney = (n) =>
  n.toLocaleString('en-US', {
    style: 'currency', currency: 'USD',
    notation: 'compact', maximumFractionDigits: 1,
  })