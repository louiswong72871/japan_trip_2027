const dishes = new Map([
  ["グリフィンドールプレート", "葛來分多烤牛肉餐"],
  ["バタービール", "無酒精奶油啤酒"],
  ["ずんだシェイク", "毛豆奶昔"],
  ["笹かま／ひょうたん揚げ", "竹葉形魚板／炸魚板串"],
  ["ひょうたん揚げ", "炸魚板串"],
  ["手焼き笹かま／現成笹かま", "自烤／即食竹葉形魚板"],
  ["合鴨仙台せり鍋", "鴨肉水芹火鍋"],
  ["牛たん焼定食", "烤牛舌套餐"],
  ["たんタタキ", "炙燒薄切牛舌"],
  ["喜久福", "鮮忌廉大福"],
  ["萩の月", "吉士忌廉海綿蛋糕"],
  ["芋ようかん", "番薯羊羹"],
  ["海老天丼", "炸蝦天婦羅蓋飯"],
  ["玉こんにゃく", "蒟蒻丸串"],
  ["揚げ茄子おろしそば", "炸茄子蘿蔔蓉蕎麥麵"],
  ["蕎麦ソフト", "蕎麥軟雪糕"],
  ["炭焼牛たん／極定食", "炭燒牛舌／特選套餐"],
  ["ヒレかつサンド", "吉列豬柳三文治"],
  ["いも恋", "番薯紅豆糯米饅頭"],
]);

export function FoodGloss({ name }: { name: string }) {
  const translations = [];
  let rest = name;
  for (const [dish, translation] of dishes) {
    if (rest.includes(dish)) {
      translations.push(translation);
      rest = rest.replace(dish, "");
    }
  }
  return translations.length ? <span className="food-gloss">{translations.join("／")}</span> : null;
}
