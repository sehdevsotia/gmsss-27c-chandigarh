import QuickLinksTypes "../types/quicklinks";
import List "mo:core/List";

module {
  public type GuideInfo = QuickLinksTypes.GuideInfo;

  public func getGuideInfo(store : List.List<GuideInfo>) : GuideInfo {
    switch (store.first()) {
      case (?info) info;
      case null defaultGuideInfo();
    };
  };

  public func updateGuideInfo(store : List.List<GuideInfo>, descriptionEn : Text, descriptionHi : Text, descriptionPa : Text, photo1Url : Text, photo2Url : Text) {
    store.clear();
    store.add({ descriptionEn; descriptionHi; descriptionPa; photo1Url; photo2Url });
  };

  public func defaultGuideInfo() : GuideInfo {
    {
      descriptionEn = "The Scouts and Guides unit of our school instills values of discipline, service, and adventure. Students learn outdoor skills, first aid, community service, and leadership through regular meetings, camps, and jamborees. Our unit has produced several National Award winners.";
      descriptionHi = "हमारे स्कूल की स्काउट और गाइड इकाई अनुशासन, सेवा और साहस के मूल्यों को बढ़ावा देती है। विद्यार्थी नियमित बैठकों, शिविरों और जंबोरी के माध्यम से आउटडोर कौशल, प्राथमिक चिकित्सा और नेतृत्व सीखते हैं।";
      descriptionPa = "ਸਾਡੇ ਸਕੂਲ ਦੀ ਸਕਾਊਟਸ ਅਤੇ ਗਾਈਡਜ਼ ਇਕਾਈ ਅਨੁਸ਼ਾਸਨ, ਸੇਵਾ ਅਤੇ ਸਾਹਸ ਦੇ ਮੁੱਲਾਂ ਨੂੰ ਉਤਸ਼ਾਹਿਤ ਕਰਦੀ ਹੈ। ਵਿਦਿਆਰਥੀ ਨਿਯਮਤ ਮੀਟਿੰਗਾਂ, ਕੈਂਪਾਂ ਅਤੇ ਜੰਬੋਰੀ ਰਾਹੀਂ ਬਾਹਰੀ ਹੁਨਰ ਅਤੇ ਲੀਡਰਸ਼ਿਪ ਸਿੱਖਦੇ ਹਨ।";
      photo1Url = "";
      photo2Url = "";
    };
  };
};
