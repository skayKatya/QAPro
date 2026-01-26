let services = {
  "стрижка": "60 грн",
  "гоління": "80 грн",
  "Миття голови": "100 грн",

  price: function () {
    let sum = 0;

    for (let key in this) {
      if (key !== "price" && key !== "minPrice" && key !== "maxPrice") {
        sum = sum + parseInt(this[key]);
      }
    }

    return sum;
  },

  minPrice: function () {
    let min = parseInt(this["стрижка"]);

    for (let key in this) {
      if (key !== "price" && key !== "minPrice" && key !== "maxPrice") {
        if (parseInt(this[key]) < min) {
          min = parseInt(this[key]);
        }
      }
    }

    return min;
  },

  maxPrice: function () {
    let max = 0;

    for (let key in this) {
      if (key !== "price" && key !== "minPrice" && key !== "maxPrice") {
        if (parseInt(this[key]) > max) {
          max = parseInt(this[key]);
        }
      }
    }
    return max;
  }
};

// додали послугу
services["Розбити скло"] = "200 грн";

// перевірка
console.log("Загальна вартість:", services.price());
console.log("Мінімальна ціна:", services.minPrice());
console.log("Максимальна ціна:", services.maxPrice());
