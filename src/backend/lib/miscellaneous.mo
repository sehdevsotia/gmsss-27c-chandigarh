import QuickLinksTypes "../types/quicklinks";
import List "mo:core/List";

module {
  public type MiscellaneousInfo = QuickLinksTypes.MiscellaneousInfo;
  public type MiscLink = QuickLinksTypes.MiscLink;

  public func getMiscellaneous(store : List.List<MiscellaneousInfo>) : MiscellaneousInfo {
    switch (store.first()) {
      case (?info) info;
      case null defaultMiscellaneous();
    };
  };

  public func updateMiscellaneous(
    store : List.List<MiscellaneousInfo>,
    descriptionEn : Text,
    descriptionHi : Text,
    descriptionPa : Text,
    links : [MiscLink],
  ) {
    let info : MiscellaneousInfo = { descriptionEn; descriptionHi; descriptionPa; links };
    store.clear();
    store.add(info);
  };

  public func defaultMiscellaneous() : MiscellaneousInfo {
    {
      descriptionEn = "Important documents and links for parents, students and staff.";
      descriptionHi = "अभिभावकों, विद्यार्थियों और कर्मचारियों के लिए महत्वपूर्ण दस्तावेज़ और लिंक।";
      descriptionPa = "ਮਾਤਾ-ਪਿਤਾ, ਵਿਦਿਆਰਥੀਆਂ ਅਤੇ ਕਰਮਚਾਰੀਆਂ ਲਈ ਮਹੱਤਵਪੂਰਣ ਦਸਤਾਵੇਜ਼ ਅਤੇ ਲਿੰਕ।";
      links = [
        { linkLabel = "School Calendar 2024-25"; url = "https://drive.google.com/file/d/1BxiMVs0XRA5nwhAJLG6h0hplnmELTGa/view?usp=sharing" },
        { linkLabel = "Admission Guidelines 2024"; url = "https://drive.google.com/file/d/1BxiMVs0XRA5nwhAJLG6h0hplnmELTGa/view?usp=sharing" },
        { linkLabel = "School Rules and Regulations"; url = "https://drive.google.com/file/d/1BxiMVs0XRA5nwhAJLG6h0hplnmELTGa/view?usp=sharing" },
      ];
    };
  };
};
