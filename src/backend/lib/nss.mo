import QuickLinksTypes "../types/quicklinks";
import List "mo:core/List";

module {
  public type NssInfo = QuickLinksTypes.NssInfo;

  public func getNssInfo(store : List.List<NssInfo>) : NssInfo {
    switch (store.first()) {
      case (?info) info;
      case null defaultNssInfo();
    };
  };

  public func updateNssInfo(store : List.List<NssInfo>, descriptionEn : Text, descriptionHi : Text, descriptionPa : Text, photo1Url : Text, photo2Url : Text) {
    store.clear();
    store.add({ descriptionEn; descriptionHi; descriptionPa; photo1Url; photo2Url });
  };

  public func defaultNssInfo() : NssInfo {
    {
      descriptionEn = "The National Service Scheme (NSS) unit of our school has been active since 1985. Under the guidance of our dedicated programme officers, students participate in community service, blood donation camps, cleanliness drives, and awareness campaigns. Our NSS unit has won multiple awards at district and state level.";
      descriptionHi = "हमारे स्कूल की राष्ट्रीय सेवा योजना (NSS) इकाई 1985 से सक्रिय है। हमारे समर्पित कार्यक्रम अधिकारियों के मार्गदर्शन में, छात्र सामुदायिक सेवा, रक्तदान शिविर, स्वच्छता अभियान और जागरूकता कार्यक्रमों में भाग लेते हैं।";
      descriptionPa = "ਸਾਡੇ ਸਕੂਲ ਦੀ ਰਾਸ਼ਟਰੀ ਸੇਵਾ ਯੋਜਨਾ (NSS) ਇਕਾਈ 1985 ਤੋਂ ਸਰਗਰਮ ਹੈ। ਸਾਡੇ ਸਮਰਪਿਤ ਪ੍ਰੋਗਰਾਮ ਅਧਿਕਾਰੀਆਂ ਦੀ ਅਗਵਾਈ ਵਿੱਚ, ਵਿਦਿਆਰਥੀ ਭਾਈਚਾਰਕ ਸੇਵਾ, ਖੂਨਦਾਨ ਕੈਂਪ ਅਤੇ ਜਾਗਰੂਕਤਾ ਮੁਹਿੰਮਾਂ ਵਿੱਚ ਹਿੱਸਾ ਲੈਂਦੇ ਹਨ।";
      photo1Url = "";
      photo2Url = "";
    };
  };
};
