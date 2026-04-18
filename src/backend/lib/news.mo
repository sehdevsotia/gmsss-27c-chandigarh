import NewsTypes "../types/news";
import List "mo:core/List";

module {
  public type NewsItem = NewsTypes.NewsItem;

  public func listNews(items : List.List<NewsItem>) : [NewsItem] {
    items.toArray();
  };

  public func getNewsItem(items : List.List<NewsItem>, id : Nat) : ?NewsItem {
    items.find(func(item) { item.id == id });
  };

  public func addNewsItem(
    items : List.List<NewsItem>,
    nextId : Nat,
    titleEn : Text,
    titleHi : Text,
    titlePa : Text,
    descriptionEn : Text,
    descriptionHi : Text,
    descriptionPa : Text,
    date : Text,
    isPublished : Bool,
  ) : NewsItem {
    let newItem : NewsItem = { id = nextId; titleEn; titleHi; titlePa; descriptionEn; descriptionHi; descriptionPa; date; isPublished };
    items.add(newItem);
    newItem;
  };

  public func updateNewsItem(
    items : List.List<NewsItem>,
    id : Nat,
    titleEn : Text,
    titleHi : Text,
    titlePa : Text,
    descriptionEn : Text,
    descriptionHi : Text,
    descriptionPa : Text,
    date : Text,
    isPublished : Bool,
  ) : Bool {
    var found = false;
    items.mapInPlace(
      func(item) {
        if (item.id == id) {
          found := true;
          { id; titleEn; titleHi; titlePa; descriptionEn; descriptionHi; descriptionPa; date; isPublished };
        } else {
          item;
        };
      }
    );
    found;
  };

  public func deleteNewsItem(items : List.List<NewsItem>, id : Nat) : Bool {
    let sizeBefore = items.size();
    let filtered = items.filter(func(item) { item.id != id });
    items.clear();
    items.append(filtered);
    items.size() < sizeBefore;
  };

  public func sampleNewsItems() : [NewsItem] {
    [
      {
        id = 1;
        titleEn = "Annual Prize Distribution Ceremony 2024-25";
        titleHi = "वार्षिक पुरस्कार वितरण समारोह 2024-25";
        titlePa = "ਸਾਲਾਨਾ ਇਨਾਮ ਵੰਡ ਸਮਾਰੋਹ 2024-25";
        descriptionEn = "The Annual Prize Distribution Ceremony for the academic year 2024-25 will be held on 15th April 2025 in the school auditorium. All parents and students are cordially invited to attend and celebrate the achievements of our outstanding students.";
        descriptionHi = "शैक्षणिक वर्ष 2024-25 के लिए वार्षिक पुरस्कार वितरण समारोह 15 अप्रैल 2025 को स्कूल सभागार में आयोजित किया जाएगा। सभी अभिभावकों और विद्यार्थियों को सादर आमंत्रित किया जाता है।";
        descriptionPa = "ਅਕਾਦਮਿਕ ਸਾਲ 2024-25 ਲਈ ਸਾਲਾਨਾ ਇਨਾਮ ਵੰਡ ਸਮਾਰੋਹ 15 ਅਪ੍ਰੈਲ 2025 ਨੂੰ ਸਕੂਲ ਆਡੀਟੋਰੀਅਮ ਵਿੱਚ ਆਯੋਜਿਤ ਕੀਤਾ ਜਾਵੇਗਾ। ਸਾਰੇ ਮਾਪਿਆਂ ਅਤੇ ਵਿਦਿਆਰਥੀਆਂ ਨੂੰ ਸਨੇਹ ਨਾਲ ਸੱਦਾ ਦਿੱਤਾ ਜਾਂਦਾ ਹੈ।";
        date = "2025-03-20";
        isPublished = true;
      },
      {
        id = 2;
        titleEn = "CBSE Board Examination Schedule Released";
        titleHi = "CBSE बोर्ड परीक्षा कार्यक्रम जारी";
        titlePa = "CBSE ਬੋਰਡ ਪ੍ਰੀਖਿਆ ਸਮਾਂ-ਸੂਚੀ ਜਾਰੀ";
        descriptionEn = "The CBSE Board Examination timetable for Class X and Class XII has been officially released. Students are advised to download the schedule from the CBSE official website and plan their preparation accordingly.";
        descriptionHi = "कक्षा X और XII के लिए CBSE बोर्ड परीक्षा समय-सारणी आधिकारिक रूप से जारी कर दी गई है।";
        descriptionPa = "ਕਲਾਸ X ਅਤੇ XII ਲਈ CBSE ਬੋਰਡ ਪ੍ਰੀਖਿਆ ਸਮਾਂ-ਸੂਚੀ ਅਧਿਕਾਰਿਕ ਤੌਰ ਤੇ ਜਾਰੀ ਕੀਤੀ ਗਈ ਹੈ।";
        date = "2025-03-10";
        isPublished = true;
      },
      {
        id = 3;
        titleEn = "School Wins State Level Science Olympiad";
        titleHi = "स्कूल ने राज्य स्तरीय विज्ञान ओलंपियाड जीता";
        titlePa = "ਸਕੂਲ ਨੇ ਰਾਜ ਪੱਧਰੀ ਵਿਗਿਆਨ ਓਲੰਪੀਆਡ ਜਿੱਤਿਆ";
        descriptionEn = "We are proud to announce that our students have won the State Level Science Olympiad 2024. Three students from Class IX and XI secured first, second, and third positions respectively.";
        descriptionHi = "हम गर्व से घोषणा करते हैं कि हमारे विद्यार्थियों ने राज्य स्तरीय विज्ञान ओलंपियाड 2024 जीता है।";
        descriptionPa = "ਅਸੀਂ ਮਾਣ ਨਾਲ ਐਲਾਨ ਕਰਦੇ ਹਾਂ ਕਿ ਸਾਡੇ ਵਿਦਿਆਰਥੀਆਂ ਨੇ ਰਾਜ ਪੱਧਰੀ ਵਿਗਿਆਨ ਓਲੰਪੀਆਡ 2024 ਜਿੱਤਿਆ ਹੈ।";
        date = "2025-02-28";
        isPublished = true;
      },
      {
        id = 4;
        titleEn = "New Computer Lab Inaugurated";
        titleHi = "नई कंप्यूटर लैब का उद्घाटन";
        titlePa = "ਨਵੀਂ ਕੰਪਿਊਟਰ ਲੈਬ ਦਾ ਉਦਘਾਟਨ";
        descriptionEn = "A state-of-the-art computer lab with 50 new workstations has been inaugurated at our school.";
        descriptionHi = "50 नए वर्कस्टेशन के साथ एक अत्याधुनिक कंप्यूटर लैब का हमारे स्कूल में उद्घाटन किया गया है।";
        descriptionPa = "50 ਨਵੇਂ ਵਰਕਸਟੇਸ਼ਨਾਂ ਨਾਲ ਇੱਕ ਅਤਿ-ਆਧੁਨਿਕ ਕੰਪਿਊਟਰ ਲੈਬ ਦਾ ਸਾਡੇ ਸਕੂਲ ਵਿੱਚ ਉਦਘਾਟਨ ਕੀਤਾ ਗਿਆ ਹੈ।";
        date = "2025-02-15";
        isPublished = true;
      },
      {
        id = 5;
        titleEn = "Admissions Open for Session 2025-26";
        titleHi = "सत्र 2025-26 के लिए प्रवेश खुले";
        titlePa = "ਸੈਸ਼ਨ 2025-26 ਲਈ ਦਾਖਲੇ ਖੁੱਲ੍ਹੇ";
        descriptionEn = "Admissions for the academic session 2025-26 are now open for all classes.";
        descriptionHi = "शैक्षणिक सत्र 2025-26 के लिए सभी कक्षाओं में प्रवेश अब खुले हैं।";
        descriptionPa = "ਅਕਾਦਮਿਕ ਸੈਸ਼ਨ 2025-26 ਲਈ ਸਾਰੀਆਂ ਕਲਾਸਾਂ ਵਿੱਚ ਦਾਖਲੇ ਹੁਣ ਖੁੱਲ੍ਹੇ ਹਨ।";
        date = "2025-01-15";
        isPublished = true;
      },
    ];
  };
};
