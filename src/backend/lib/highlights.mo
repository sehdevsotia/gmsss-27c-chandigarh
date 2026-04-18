import HighlightsTypes "../types/highlights";
import List "mo:core/List";
import Order "mo:core/Order";

module {
  public type Highlight = HighlightsTypes.Highlight;

  public func defaultHighlights() : [Highlight] {
    [
      {
        id = "students";
        icon = "Users";
        titleEn = "Students Enrolled";
        titleHi = "नामांकित विद्यार्थी";
        titlePa = "ਦਾਖਲ ਵਿਦਿਆਰਥੀ";
        valueEn = "1200+";
        valueHi = "1200+";
        valuePa = "1200+";
        descriptionEn = "Total students across all classes";
        descriptionHi = "सभी कक्षाओं में कुल विद्यार्थी";
        descriptionPa = "ਸਾਰੀਆਂ ਕਲਾਸਾਂ ਵਿੱਚ ਕੁੱਲ ਵਿਦਿਆਰਥੀ";
        order = 1;
      },
      {
        id = "staff";
        icon = "GraduationCap";
        titleEn = "Teaching Staff";
        titleHi = "शिक्षण स्टाफ";
        titlePa = "ਅਧਿਆਪਨ ਸਟਾਫ਼";
        valueEn = "65+";
        valueHi = "65+";
        valuePa = "65+";
        descriptionEn = "Qualified and experienced teachers";
        descriptionHi = "योग्य और अनुभवी शिक्षक";
        descriptionPa = "ਯੋਗ ਅਤੇ ਤਜਰਬੇਕਾਰ ਅਧਿਆਪਕ";
        order = 2;
      },
      {
        id = "excellence";
        icon = "Star";
        titleEn = "Years of Excellence";
        titleHi = "उत्कृष्टता के वर्ष";
        titlePa = "ਉੱਤਮਤਾ ਦੇ ਸਾਲ";
        valueEn = "72+";
        valueHi = "72+";
        valuePa = "72+";
        descriptionEn = "Serving quality education since 1952";
        descriptionHi = "1952 से गुणवत्तापूर्ण शिक्षा प्रदान कर रहे हैं";
        descriptionPa = "1952 ਤੋਂ ਗੁਣਵੱਤਾਪੂਰਣ ਸਿੱਖਿਆ ਪ੍ਰਦਾਨ ਕਰ ਰਹੇ ਹਾਂ";
        order = 3;
      },
      {
        id = "clubs";
        icon = "Award";
        titleEn = "Clubs and Activities";
        titleHi = "क्लब और गतिविधियाँ";
        titlePa = "ਕਲੱਬ ਅਤੇ ਗਤੀਵਿਧੀਆਂ";
        valueEn = "15+";
        valueHi = "15+";
        valuePa = "15+";
        descriptionEn = "Extracurricular clubs and activities";
        descriptionHi = "पाठ्येतर क्लब और गतिविधियाँ";
        descriptionPa = "ਪਾਠਕ੍ਰਮ ਤੋਂ ਬਾਹਰੀ ਕਲੱਬ ਅਤੇ ਗਤੀਵਿਧੀਆਂ";
        order = 4;
      },
      {
        id = "founded";
        icon = "Calendar";
        titleEn = "Founded";
        titleHi = "स्थापित";
        titlePa = "ਸਥਾਪਿਤ";
        valueEn = "1952";
        valueHi = "1952";
        valuePa = "1952";
        descriptionEn = "Established in 1952";
        descriptionHi = "1952 में स्थापित";
        descriptionPa = "1952 ਵਿੱਚ ਸਥਾਪਿਤ";
        order = 5;
      },
      {
        id = "affiliation";
        icon = "BookOpen";
        titleEn = "CBSE Affiliation";
        titleHi = "CBSE संबद्धता";
        titlePa = "CBSE ਮਾਨਤਾ";
        valueEn = "Since 1952";
        valueHi = "1952 से";
        valuePa = "1952 ਤੋਂ";
        descriptionEn = "Affiliated to CBSE board";
        descriptionHi = "CBSE बोर्ड से संबद्ध";
        descriptionPa = "CBSE ਬੋਰਡ ਨਾਲ ਮਾਨਤਾ ਪ੍ਰਾਪਤ";
        order = 6;
      },
      {
        id = "labs";
        icon = "Monitor";
        titleEn = "Computer Labs";
        titleHi = "कंप्यूटर प्रयोगशालाएं";
        titlePa = "ਕੰਪਿਊਟਰ ਲੈਬਾਂ";
        valueEn = "3";
        valueHi = "3";
        valuePa = "3";
        descriptionEn = "Modern computer laboratories";
        descriptionHi = "आधुनिक कंप्यूटर प्रयोगशालाएं";
        descriptionPa = "ਆਧੁਨਿਕ ਕੰਪਿਊਟਰ ਲੈਬਾਰੇਟਰੀਆਂ";
        order = 7;
      },
      {
        id = "sports";
        icon = "Trophy";
        titleEn = "Sports Facilities";
        titleHi = "खेल सुविधाएं";
        titlePa = "ਖੇਡ ਸਹੂਲਤਾਂ";
        valueEn = "5+";
        valueHi = "5+";
        valuePa = "5+";
        descriptionEn = "Sports grounds and indoor facilities";
        descriptionHi = "खेल के मैदान और इनडोर सुविधाएं";
        descriptionPa = "ਖੇਡ ਦੇ ਮੈਦਾਨ ਅਤੇ ਇਨਡੋਰ ਸਹੂਲਤਾਂ";
        order = 8;
      },
      {
        id = "smartclass";
        icon = "Presentation";
        titleEn = "Smart Classrooms";
        titleHi = "स्मार्ट कक्षाएं";
        titlePa = "ਸਮਾਰਟ ਕਲਾਸਰੂਮ";
        valueEn = "25+";
        valueHi = "25+";
        valuePa = "25+";
        descriptionEn = "Technology-enabled smart classrooms";
        descriptionHi = "प्रौद्योगिकी-सक्षम स्मार्ट कक्षाएं";
        descriptionPa = "ਤਕਨੀਕ-ਸਮਰੱਥ ਸਮਾਰਟ ਕਲਾਸਰੂਮ";
        order = 9;
      },
      {
        id = "awards";
        icon = "Medal";
        titleEn = "Awards Won";
        titleHi = "जीते हुए पुरस्कार";
        titlePa = "ਜਿੱਤੇ ਇਨਾਮ";
        valueEn = "50+";
        valueHi = "50+";
        valuePa = "50+";
        descriptionEn = "National and state level awards";
        descriptionHi = "राष्ट्रीय और राज्य स्तरीय पुरस्कार";
        descriptionPa = "ਰਾਸ਼ਟਰੀ ਅਤੇ ਰਾਜ ਪੱਧਰੀ ਇਨਾਮ";
        order = 10;
      },
    ];
  };

  public func listHighlights(highlights : List.List<Highlight>) : [Highlight] {
    highlights.sortInPlace(func(a : Highlight, b : Highlight) : Order.Order {
      if (a.order < b.order) #less
      else if (a.order > b.order) #greater
      else #equal
    });
    highlights.toArray();
  };

  public func addHighlight(
    highlights : List.List<Highlight>,
    id : Text,
    icon : Text,
    titleEn : Text,
    titleHi : Text,
    titlePa : Text,
    valueEn : Text,
    valueHi : Text,
    valuePa : Text,
    descriptionEn : Text,
    descriptionHi : Text,
    descriptionPa : Text,
    order : Nat,
  ) : Highlight {
    let highlight : Highlight = { id; icon; titleEn; titleHi; titlePa; valueEn; valueHi; valuePa; descriptionEn; descriptionHi; descriptionPa; order };
    highlights.add(highlight);
    highlight;
  };

  public func updateHighlight(
    highlights : List.List<Highlight>,
    id : Text,
    icon : Text,
    titleEn : Text,
    titleHi : Text,
    titlePa : Text,
    valueEn : Text,
    valueHi : Text,
    valuePa : Text,
    descriptionEn : Text,
    descriptionHi : Text,
    descriptionPa : Text,
    order : Nat,
  ) : Bool {
    var found = false;
    highlights.mapInPlace(func(h) {
      if (h.id == id) {
        found := true;
        { id; icon; titleEn; titleHi; titlePa; valueEn; valueHi; valuePa; descriptionEn; descriptionHi; descriptionPa; order };
      } else {
        h;
      };
    });
    found;
  };

  public func deleteHighlight(highlights : List.List<Highlight>, id : Text) : Bool {
    let sizeBefore = highlights.size();
    let filtered = highlights.filter(func(h) { h.id != id });
    highlights.clear();
    highlights.append(filtered);
    highlights.size() < sizeBefore;
  };

  public func reorderHighlights(highlights : List.List<Highlight>, orders : [(Text, Nat)]) : () {
    highlights.mapInPlace(func(h) {
      var newOrder = h.order;
      for ((hId, ord) in orders.vals()) {
        if (hId == h.id) { newOrder := ord };
      };
      { h with order = newOrder };
    });
  };
};
