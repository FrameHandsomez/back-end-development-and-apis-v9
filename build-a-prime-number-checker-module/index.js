// ฟังก์ชันตรวจสอบเลขจำนวนเฉพาะ (Prime Number)
function isPrime(num) {
  // เลขจำนวนเฉพาะต้องเป็นจำนวนเต็มที่มากกว่า 1
  if (num <= 1) return false;
  if (num === 2) return true;
  // เลขคู่ที่มากกว่า 2 ไม่เป็นเลขจำนวนเฉพาะ
  if (num % 2 === 0) return false;

  // วนลูปเช็กตัวหารตั้งแต่เลข 3 ไปจนถึงค่า Square Root ของตัวมันเอง
  for (let i = 3; i <= Math.sqrt(num); i += 2) {
    if (num % i === 0) return false;
  }
  
  return true;
}

// ส่งออกเป็น Named Property ของ module.exports ตาม User Stories
module.exports = {
  isPrime: isPrime
};
