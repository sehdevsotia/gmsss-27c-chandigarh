import QuickLinksTypes "../types/quicklinks";
import List "mo:core/List";

module {
  public type Club = QuickLinksTypes.Club;

  public func listClubs(clubs : List.List<Club>) : [Club] {
    clubs.toArray();
  };

  public func addClub(
    clubs : List.List<Club>,
    nextId : Nat,
    nameEn : Text,
    nameHi : Text,
    namePa : Text,
    descriptionEn : Text,
    descriptionHi : Text,
    descriptionPa : Text,
    photo1Url : Text,
    photo2Url : Text,
    order : Nat,
  ) : Club {
    let newClub : Club = { id = nextId; nameEn; nameHi; namePa; descriptionEn; descriptionHi; descriptionPa; photo1Url; photo2Url; order };
    clubs.add(newClub);
    newClub;
  };

  public func updateClub(
    clubs : List.List<Club>,
    id : Nat,
    nameEn : Text,
    nameHi : Text,
    namePa : Text,
    descriptionEn : Text,
    descriptionHi : Text,
    descriptionPa : Text,
    photo1Url : Text,
    photo2Url : Text,
    order : Nat,
  ) : Bool {
    var found = false;
    clubs.mapInPlace(
      func(c) {
        if (c.id == id) {
          found := true;
          { id; nameEn; nameHi; namePa; descriptionEn; descriptionHi; descriptionPa; photo1Url; photo2Url; order };
        } else {
          c;
        };
      }
    );
    found;
  };

  public func deleteClub(clubs : List.List<Club>, id : Nat) : Bool {
    let sizeBefore = clubs.size();
    let filtered = clubs.filter(func(c) { c.id != id });
    clubs.clear();
    clubs.append(filtered);
    clubs.size() < sizeBefore;
  };

  public func sampleClubs() : [Club] {
    [
      {
        id = 1;
        nameEn = "Eco Club";
        nameHi = "पर्यावरण क्लब";
        namePa = "ਵਾਤਾਵਰਣ ਕਲੱਬ";
        descriptionEn = "Students work to promote environmental awareness and sustainability through tree plantation drives and cleanliness campaigns.";
        descriptionHi = "विद्यार्थी वृक्षारोपण अभियान और स्वच्छता कार्यक्रमों के माध्यम से पर्यावरण जागरूकता को बढ़ावा देते हैं।";
        descriptionPa = "ਵਿਦਿਆਰਥੀ ਰੁੱਖ ਲਗਾਉਣ ਅਤੇ ਸਫਾਈ ਮੁਹਿੰਮਾਂ ਰਾਹੀਂ ਵਾਤਾਵਰਣ ਜਾਗਰੂਕਤਾ ਫੈਲਾਉਂਦੇ ਹਨ।";
        photo1Url = "";
        photo2Url = "";
        order = 1;
      },
      {
        id = 2;
        nameEn = "Science Club";
        nameHi = "विज्ञान क्लब";
        namePa = "ਵਿਗਿਆਨ ਕਲੱਬ";
        descriptionEn = "Encourages scientific curiosity and innovation through experiments, projects, and participation in science fairs.";
        descriptionHi = "प्रयोगों, परियोजनाओं और विज्ञान मेलों में भागीदारी के माध्यम से वैज्ञानिक जिज्ञासा को प्रोत्साहित करता है।";
        descriptionPa = "ਪ੍ਰਯੋਗਾਂ, ਪ੍ਰੋਜੈਕਟਾਂ ਅਤੇ ਵਿਗਿਆਨ ਮੇਲਿਆਂ ਰਾਹੀਂ ਵਿਗਿਆਨਕ ਉਤਸੁਕਤਾ ਨੂੰ ਉਤਸ਼ਾਹਿਤ ਕਰਦਾ ਹੈ।";
        photo1Url = "";
        photo2Url = "";
        order = 2;
      },
      {
        id = 3;
        nameEn = "Literary Club";
        nameHi = "साहित्यिक क्लब";
        namePa = "ਸਾਹਿਤਕ ਕਲੱਬ";
        descriptionEn = "Promotes reading, writing, and public speaking skills through debates, essay competitions, and poetry sessions.";
        descriptionHi = "वाद-विवाद, निबंध प्रतियोगिताओं और कविता सत्रों के माध्यम से पठन और लेखन कौशल को बढ़ावा देता है।";
        descriptionPa = "ਬਹਿਸਾਂ, ਲੇਖ ਮੁਕਾਬਲਿਆਂ ਅਤੇ ਕਵਿਤਾ ਸੈਸ਼ਨਾਂ ਰਾਹੀਂ ਪੜ੍ਹਾਈ ਅਤੇ ਲਿਖਾਈ ਕਲਾ ਨੂੰ ਉਤਸ਼ਾਹਿਤ ਕਰਦਾ ਹੈ।";
        photo1Url = "";
        photo2Url = "";
        order = 3;
      },
      {
        id = 4;
        nameEn = "Sports Club";
        nameHi = "खेल क्लब";
        namePa = "ਖੇਡ ਕਲੱਬ";
        descriptionEn = "Fosters teamwork, discipline, and physical fitness through inter-school competitions and sports events.";
        descriptionHi = "अंतर-विद्यालय प्रतियोगिताओं और खेल आयोजनों के माध्यम से टीमवर्क और अनुशासन को बढ़ावा देता है।";
        descriptionPa = "ਅੰਤਰ-ਸਕੂਲ ਮੁਕਾਬਲਿਆਂ ਅਤੇ ਖੇਡ ਸਮਾਗਮਾਂ ਰਾਹੀਂ ਟੀਮਵਰਕ ਅਤੇ ਅਨੁਸ਼ਾਸਨ ਨੂੰ ਉਤਸ਼ਾਹਿਤ ਕਰਦਾ ਹੈ।";
        photo1Url = "";
        photo2Url = "";
        order = 4;
      },
    ];
  };
};
