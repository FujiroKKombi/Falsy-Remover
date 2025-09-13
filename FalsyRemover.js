function bouncer (arrayArg) {
  let i = 0;
  let newArray = [];
  while (i < arrayArg.length) {
    if (!arrayArg[i] === false) {
      newArray.push(arrayArg[i]);
    }
    i += 1;
  }
  return newArray;
}