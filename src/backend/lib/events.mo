import EventTypes "../types/events";
import List "mo:core/List";

module {
  public type Event = EventTypes.Event;

  public func listEvents(items : List.List<Event>) : [Event] {
    items.toArray();
  };

  public func getEvent(items : List.List<Event>, id : Nat) : ?Event {
    items.find(func(item) { item.id == id });
  };

  public func addEvent(
    items : List.List<Event>,
    nextId : Nat,
    titleEn : Text,
    titleHi : Text,
    titlePa : Text,
    descriptionEn : Text,
    descriptionHi : Text,
    descriptionPa : Text,
    date : Text,
    status : Text,
    imageUrl : ?Text,
  ) : Event {
    let newItem : Event = { id = nextId; titleEn; titleHi; titlePa; descriptionEn; descriptionHi; descriptionPa; date; status; imageUrl };
    items.add(newItem);
    newItem;
  };

  public func updateEvent(
    items : List.List<Event>,
    id : Nat,
    titleEn : Text,
    titleHi : Text,
    titlePa : Text,
    descriptionEn : Text,
    descriptionHi : Text,
    descriptionPa : Text,
    date : Text,
    status : Text,
    imageUrl : ?Text,
  ) : Bool {
    var found = false;
    items.mapInPlace(
      func(item) {
        if (item.id == id) {
          found := true;
          { id; titleEn; titleHi; titlePa; descriptionEn; descriptionHi; descriptionPa; date; status; imageUrl };
        } else {
          item;
        };
      }
    );
    found;
  };

  public func deleteEvent(items : List.List<Event>, id : Nat) : Bool {
    let sizeBefore = items.size();
    let filtered = items.filter(func(item) { item.id != id });
    items.clear();
    items.append(filtered);
    items.size() < sizeBefore;
  };

  public func sampleEvents() : [Event] {
    [
      {
        id = 1;
        titleEn = "Annual Sports Day 2025";
        titleHi = "वार्षिक खेल दिवस 2025";
        titlePa = "ਸਾਲਾਨਾ ਖੇਡ ਦਿਵਸ 2025";
        descriptionEn = "The Annual Sports Day will be celebrated with great enthusiasm. Students will participate in various athletic events including track and field, team sports, and cultural performances.";
        descriptionHi = "वार्षिक खेल दिवस बड़े उत्साह के साथ मनाया जाएगा।";
        descriptionPa = "ਸਾਲਾਨਾ ਖੇਡ ਦਿਵਸ ਬਹੁਤ ਉਤਸ਼ਾਹ ਨਾਲ ਮਨਾਇਆ ਜਾਵੇਗਾ।";
        date = "2025-04-20";
        status = "upcoming";
        imageUrl = ?"https://placehold.co/600x400?text=Sports+Day";
      },
      {
        id = 2;
        titleEn = "Science Exhibition 2025";
        titleHi = "विज्ञान प्रदर्शनी 2025";
        titlePa = "ਵਿਗਿਆਨ ਪ੍ਰਦਰਸ਼ਨੀ 2025";
        descriptionEn = "Students from Class VI to XII will showcase their innovative science projects at the Annual Science Exhibition.";
        descriptionHi = "कक्षा VI से XII के विद्यार्थी वार्षिक विज्ञान प्रदर्शनी में अपने अभिनव विज्ञान प्रोजेक्ट प्रदर्शित करेंगे।";
        descriptionPa = "ਕਲਾਸ VI ਤੋਂ XII ਦੇ ਵਿਦਿਆਰਥੀ ਸਾਲਾਨਾ ਵਿਗਿਆਨ ਪ੍ਰਦਰਸ਼ਨੀ ਵਿੱਚ ਆਪਣੇ ਨਵੀਨ ਵਿਗਿਆਨ ਪ੍ਰੋਜੈਕਟ ਪ੍ਰਦਰਸ਼ਿਤ ਕਰਨਗੇ।";
        date = "2025-04-10";
        status = "upcoming";
        imageUrl = ?"https://placehold.co/600x400?text=Science+Exhibition";
      },
      {
        id = 3;
        titleEn = "Republic Day Celebration";
        titleHi = "गणतंत्र दिवस समारोह";
        titlePa = "ਗਣਤੰਤਰ ਦਿਵਸ ਸਮਾਰੋਹ";
        descriptionEn = "The school celebrated Republic Day with flag hoisting ceremony, cultural programs, and patriotic songs performed by students.";
        descriptionHi = "विद्यालय ने ध्वजारोहण समारोह, सांस्कृतिक कार्यक्रमों और देशभक्ति गीतों के साथ गणतंत्र दिवस मनाया।";
        descriptionPa = "ਸਕੂਲ ਨੇ ਝੰਡਾ ਲਹਿਰਾਉਣ ਦੀ ਰਸਮ, ਸੱਭਿਆਚਾਰਕ ਪ੍ਰੋਗਰਾਮਾਂ ਨਾਲ ਗਣਤੰਤਰ ਦਿਵਸ ਮਨਾਇਆ।";
        date = "2025-01-26";
        status = "past";
        imageUrl = ?"https://placehold.co/600x400?text=Republic+Day";
      },
      {
        id = 4;
        titleEn = "Inter-School Debate Competition";
        titleHi = "अंतर-विद्यालय वाद-विवाद प्रतियोगिता";
        titlePa = "ਅੰਤਰ-ਸਕੂਲ ਬਹਿਸ ਮੁਕਾਬਲਾ";
        descriptionEn = "Our school hosted the Inter-School Debate Competition with participation from 15 schools across Chandigarh.";
        descriptionHi = "हमारे स्कूल ने चंडीगढ़ के 15 स्कूलों की भागीदारी के साथ अंतर-विद्यालय वाद-विवाद प्रतियोगिता आयोजित की।";
        descriptionPa = "ਸਾਡੇ ਸਕੂਲ ਨੇ ਚੰਡੀਗੜ੍ਹ ਦੇ 15 ਸਕੂਲਾਂ ਦੀ ਭਾਗੀਦਾਰੀ ਨਾਲ ਅੰਤਰ-ਸਕੂਲ ਬਹਿਸ ਮੁਕਾਬਲੇ ਦੀ ਮੇਜ਼ਬਾਨੀ ਕੀਤੀ।";
        date = "2025-01-15";
        status = "past";
        imageUrl = ?"https://placehold.co/600x400?text=Debate+Competition";
      },
      {
        id = 5;
        titleEn = "Parent-Teacher Meeting";
        titleHi = "अभिभावक-शिक्षक बैठक";
        titlePa = "ਮਾਤਾ-ਪਿਤਾ-ਅਧਿਆਪਕ ਮੀਟਿੰਗ";
        descriptionEn = "The quarterly Parent-Teacher Meeting for Classes IX-XII will be held.";
        descriptionHi = "कक्षा IX-XII के लिए त्रैमासिक अभिभावक-शिक्षक बैठक आयोजित होगी।";
        descriptionPa = "ਕਲਾਸ IX-XII ਲਈ ਤਿਮਾਹੀ ਮਾਤਾ-ਪਿਤਾ-ਅਧਿਆਪਕ ਮੀਟਿੰਗ ਹੋਵੇਗੀ।";
        date = "2025-04-05";
        status = "upcoming";
        imageUrl = null;
      },
    ];
  };
};
