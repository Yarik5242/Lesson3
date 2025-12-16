//   let totalPrice = 5000;
//  const isVip = true;
//   let accountBalance = 6000;

//   if (isVip) {
//     console.log(`У вас есть подписка. Цена со скидкой: ${ totalPrice - totalPrice * 0.1}`)
//   } else {
//     console.log('Подписки нету, скидки нету')
//   }

//   if (accountBalance >= totalPrice) {
//     console.log('Покупка прошла!')
//   } else {
//     console.log('Не хватает денег))')
//   }



  let totalPrice = 5000;
  const isVip = true;
  let accountBalance = 6000;

  if (isVip === true ) {
     discount = totalPrice * 0.1;
    console.log(`У вас есть подписка. Ваша скидка: ${discount}`);
   console.log(`Ваша новая цена ${totalPrice - discount}`);
  } else {
    console.log('Подписки нету, скидки нету');
  }

  if (accountBalance >= totalPrice) {
    console.log('Покупка прошла!');
  } else {
    console.log('Не хватает денег))');
  };