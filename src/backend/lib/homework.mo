import HomeworkTypes "../types/homework";
import List "mo:core/List";

module {
  public type HomeworkItem = HomeworkTypes.HomeworkItem;

  public func listHomework(items : List.List<HomeworkItem>) : [HomeworkItem] {
    items.toArray();
  };

  public func listHomeworkByClass(items : List.List<HomeworkItem>, className : Text) : [HomeworkItem] {
    items.filter(func(item) { item.className == className }).toArray();
  };

  public func getHomeworkItem(items : List.List<HomeworkItem>, id : Nat) : ?HomeworkItem {
    items.find(func(item) { item.id == id });
  };

  public func addHomeworkItem(
    items : List.List<HomeworkItem>,
    nextId : Nat,
    className : Text,
    subjectEn : Text,
    subjectHi : Text,
    subjectPa : Text,
    titleEn : Text,
    titleHi : Text,
    titlePa : Text,
    descriptionEn : Text,
    descriptionHi : Text,
    descriptionPa : Text,
    dateAssigned : Text,
    dueDate : Text,
  ) : HomeworkItem {
    let newItem : HomeworkItem = { id = nextId; className; subjectEn; subjectHi; subjectPa; titleEn; titleHi; titlePa; descriptionEn; descriptionHi; descriptionPa; dateAssigned; dueDate };
    items.add(newItem);
    newItem;
  };

  public func updateHomeworkItem(
    items : List.List<HomeworkItem>,
    id : Nat,
    className : Text,
    subjectEn : Text,
    subjectHi : Text,
    subjectPa : Text,
    titleEn : Text,
    titleHi : Text,
    titlePa : Text,
    descriptionEn : Text,
    descriptionHi : Text,
    descriptionPa : Text,
    dateAssigned : Text,
    dueDate : Text,
  ) : Bool {
    var found = false;
    items.mapInPlace(
      func(item) {
        if (item.id == id) {
          found := true;
          { id; className; subjectEn; subjectHi; subjectPa; titleEn; titleHi; titlePa; descriptionEn; descriptionHi; descriptionPa; dateAssigned; dueDate };
        } else {
          item;
        };
      }
    );
    found;
  };

  public func deleteHomeworkItem(items : List.List<HomeworkItem>, id : Nat) : Bool {
    let sizeBefore = items.size();
    let filtered = items.filter(func(item) { item.id != id });
    items.clear();
    items.append(filtered);
    items.size() < sizeBefore;
  };

  public func sampleHomeworkItems() : [HomeworkItem] {
    [
      {
        id = 1;
        className = "Class 5";
        subjectEn = "Mathematics"; subjectHi = "गणित"; subjectPa = "ਗਣਿਤ";
        titleEn = "Fractions and Decimals"; titleHi = "भिन्न और दशमलव"; titlePa = "ਭਿੰਨ ਅਤੇ ਦਸ਼ਮਲਵ";
        descriptionEn = "Complete Exercise 7.3 (Q1-Q10) from NCERT textbook.";
        descriptionHi = "NCERT पाठ्यपुस्तक से अभ्यास 7.3 (Q1-Q10) पूरा करें।";
        descriptionPa = "NCERT ਪਾਠ-ਪੁਸਤਕ ਤੋਂ ਅਭਿਆਸ 7.3 (Q1-Q10) ਪੂਰਾ ਕਰੋ।";
        dateAssigned = "2025-03-18";
        dueDate = "2025-03-22";
      },
      {
        id = 2;
        className = "Class 5";
        subjectEn = "English"; subjectHi = "अंग्रेज़ी"; subjectPa = "ਅੰਗਰੇਜ਼ੀ";
        titleEn = "Creative Writing"; titleHi = "रचनात्मक लेखन"; titlePa = "ਰਚਨਾਤਮਕ ਲਿਖਾਈ";
        descriptionEn = "Write a paragraph (80-100 words) on 'My School'.";
        descriptionHi = "'मेरा स्कूल' पर एक अनुच्छेद (80-100 शब्द) लिखें।";
        descriptionPa = "'ਮੇਰਾ ਸਕੂਲ' ਤੇ ਇੱਕ ਪੈਰਾਗ੍ਰਾਫ (80-100 ਸ਼ਬਦ) ਲਿਖੋ।";
        dateAssigned = "2025-03-18";
        dueDate = "2025-03-20";
      },
      {
        id = 3;
        className = "Class 6";
        subjectEn = "Science"; subjectHi = "विज्ञान"; subjectPa = "ਵਿਗਿਆਨ";
        titleEn = "Food and Nutrition"; titleHi = "भोजन और पोषण"; titlePa = "ਭੋਜਨ ਅਤੇ ਪੋਸ਼ਣ";
        descriptionEn = "Read Chapter 2 - Components of Food. Answer Q1-Q5 from the exercise.";
        descriptionHi = "अध्याय 2 - भोजन के घटक पढ़ें। अभ्यास से Q1-Q5 के उत्तर दें।";
        descriptionPa = "ਅਧਿਆਇ 2 - ਭੋਜਨ ਦੇ ਅੰਗ ਪੜ੍ਹੋ। ਅਭਿਆਸ ਤੋਂ Q1-Q5 ਦੇ ਜਵਾਬ ਦਿਓ।";
        dateAssigned = "2025-03-17";
        dueDate = "2025-03-21";
      },
      {
        id = 4;
        className = "Class 9";
        subjectEn = "Mathematics"; subjectHi = "गणित"; subjectPa = "ਗਣਿਤ";
        titleEn = "Triangles - Congruence"; titleHi = "त्रिभुज - सर्वांगसमता"; titlePa = "ਤਿਕੋਣ - ਸਰਵਾਂਗਸਮਤਾ";
        descriptionEn = "Solve all theorems and problems from Exercise 7.1 to 7.3.";
        descriptionHi = "अभ्यास 7.1 से 7.3 के सभी प्रमेय और समस्याएं हल करें।";
        descriptionPa = "ਅਭਿਆਸ 7.1 ਤੋਂ 7.3 ਦੇ ਸਾਰੇ ਸਿਧਾਂਤ ਅਤੇ ਸਮੱਸਿਆਵਾਂ ਹੱਲ ਕਰੋ।";
        dateAssigned = "2025-03-17";
        dueDate = "2025-03-24";
      },
      {
        id = 5;
        className = "Class 12";
        subjectEn = "Mathematics"; subjectHi = "गणित"; subjectPa = "ਗਣਿਤ";
        titleEn = "Integration - Practice Set"; titleHi = "समाकलन - अभ्यास सेट"; titlePa = "ਇੰਟੀਗਰੇਸ਼ਨ - ਅਭਿਆਸ ਸੈੱਟ";
        descriptionEn = "Solve all miscellaneous exercises from Chapter 7 - Integrals.";
        descriptionHi = "अध्याय 7 - समाकलन के सभी विविध अभ्यास हल करें।";
        descriptionPa = "ਅਧਿਆਇ 7 - ਇੰਟੀਗ੍ਰਲਜ਼ ਤੋਂ ਸਾਰੇ ਮਿਲੇ-ਜੁਲੇ ਅਭਿਆਸ ਹੱਲ ਕਰੋ।";
        dateAssigned = "2025-03-18";
        dueDate = "2025-03-25";
      },
    ];
  };
};
