// Card number check (Luhn)
const luhn = (n) => {
  let s = 0,
    d = 0;
  for (let i = n.length - 1; i >= 0; i--) {
    let x = +n[i];
    if (d++ % 2) {
      x *= 2;
      if (x > 9) x -= 9;
    }
    s += x;
  }
  return s % 10 === 0;
};
