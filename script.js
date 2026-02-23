// https://moodle.adatechschool.fr/mod/assign/view.php?id=28764

orders = [
  { user: "Lina", amount: 20 },
  { user: "Lina", amount: 15 },
  { user: "Sarah", amount: 30 }
]

function totalByUser(orders) {
  return orders.reduce((totals, order) => {
    totals[order.user] ??= 0
    totals[order.user] += order.amount
    return totals
  }, {})
}

console.log(totalByUser(orders))
