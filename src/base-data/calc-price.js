import { computerTech, factors2017, factorsCurrent } from "./price";

export const sumBase = (allQuan, priceArr) => {
    let sum = 0;
    for (let i = 0; i < priceArr.length; i++) {
      const element = priceArr[i];
      sum += allQuan[i] * element['price'];
    }
    return sum;
};

export const sumWithComp = (summaBase) => (summaBase * computerTech).toFixed(2);

export const sum2017 = (summaWithComp) => (summaWithComp * 1000 * factors2017).toFixed(2);

export const sumCur = (summa2017, lastFactorByCurMonth) => (summa2017 * factorsCurrent * lastFactorByCurMonth).toFixed(2);