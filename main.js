var suz = prompt("so'z");
if (suz) {
  var suz1 = suz[0];
  var suz2 = suz.slice(1);
  if (suz1 === suz1.toLocaleUpperCase()) {
    console.log(suz1.toLocaleLowerCase() + suz2);
  } else {
    console.log(suz1.toLocaleUpperCase() + suz2);
  }
}