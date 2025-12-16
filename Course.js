
let fileSize = 10000;
let isPremium = true;


if (fileSize  ===0) {
  console.log('Пустой файл');
} else if(fileSize > 5000 && isPremium && fileSize > 10000) {
  console.log('Файл большой');
} else {
  console.log('Нормас');
};


