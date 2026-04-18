import GalleryTypes "../types/gallery";
import List "mo:core/List";

module {
  public type GalleryAlbum = GalleryTypes.GalleryAlbum;
  public type GalleryPhoto = GalleryTypes.GalleryPhoto;

  public func listAlbums(albumsList : List.List<GalleryAlbum>) : [GalleryAlbum] {
    albumsList.toArray();
  };

  public func getAlbum(albumsList : List.List<GalleryAlbum>, id : Nat) : ?GalleryAlbum {
    albumsList.find(func(a) { a.id == id });
  };

  public func addAlbum(
    albumsList : List.List<GalleryAlbum>,
    nextId : Nat,
    nameEn : Text,
    nameHi : Text,
    namePa : Text,
    descriptionEn : Text,
    descriptionHi : Text,
    descriptionPa : Text,
    coverImageUrl : Text,
  ) : GalleryAlbum {
    let newAlbum : GalleryAlbum = { id = nextId; nameEn; nameHi; namePa; descriptionEn; descriptionHi; descriptionPa; coverImageUrl };
    albumsList.add(newAlbum);
    newAlbum;
  };

  public func updateAlbum(
    albumsList : List.List<GalleryAlbum>,
    id : Nat,
    nameEn : Text,
    nameHi : Text,
    namePa : Text,
    descriptionEn : Text,
    descriptionHi : Text,
    descriptionPa : Text,
    coverImageUrl : Text,
  ) : Bool {
    var found = false;
    albumsList.mapInPlace(
      func(a) {
        if (a.id == id) {
          found := true;
          { id; nameEn; nameHi; namePa; descriptionEn; descriptionHi; descriptionPa; coverImageUrl };
        } else {
          a;
        };
      }
    );
    found;
  };

  public func deleteAlbum(albumsList : List.List<GalleryAlbum>, id : Nat) : Bool {
    let sizeBefore = albumsList.size();
    let filtered = albumsList.filter(func(a) { a.id != id });
    albumsList.clear();
    albumsList.append(filtered);
    albumsList.size() < sizeBefore;
  };

  public func listPhotos(photosList : List.List<GalleryPhoto>) : [GalleryPhoto] {
    photosList.toArray();
  };

  public func listPhotosByAlbum(photosList : List.List<GalleryPhoto>, albumId : Nat) : [GalleryPhoto] {
    photosList.filter(func(p) { p.albumId == albumId }).toArray();
  };

  public func getPhoto(photosList : List.List<GalleryPhoto>, id : Nat) : ?GalleryPhoto {
    photosList.find(func(p) { p.id == id });
  };

  public func addPhoto(
    photosList : List.List<GalleryPhoto>,
    nextId : Nat,
    albumId : Nat,
    imageUrl : Text,
    captionEn : Text,
    captionHi : Text,
    captionPa : Text,
  ) : GalleryPhoto {
    let newPhoto : GalleryPhoto = { id = nextId; albumId; imageUrl; captionEn; captionHi; captionPa };
    photosList.add(newPhoto);
    newPhoto;
  };

  public func updatePhoto(
    photosList : List.List<GalleryPhoto>,
    id : Nat,
    albumId : Nat,
    imageUrl : Text,
    captionEn : Text,
    captionHi : Text,
    captionPa : Text,
  ) : Bool {
    var found = false;
    photosList.mapInPlace(
      func(p) {
        if (p.id == id) {
          found := true;
          { id; albumId; imageUrl; captionEn; captionHi; captionPa };
        } else {
          p;
        };
      }
    );
    found;
  };

  public func deletePhoto(photosList : List.List<GalleryPhoto>, id : Nat) : Bool {
    let sizeBefore = photosList.size();
    let filtered = photosList.filter(func(p) { p.id != id });
    photosList.clear();
    photosList.append(filtered);
    photosList.size() < sizeBefore;
  };

  public func sampleAlbums() : [GalleryAlbum] {
    [
      {
        id = 1;
        nameEn = "School Campus 2024";
        nameHi = "विद्यालय परिसर 2024";
        namePa = "ਸਕੂਲ ਕੈਂਪਸ 2024";
        descriptionEn = "Photos of our school campus, classrooms, labs, and facilities";
        descriptionHi = "हमारे स्कूल परिसर, कक्षाओं, प्रयोगशालाओं और सुविधाओं की तस्वीरें";
        descriptionPa = "ਸਾਡੇ ਸਕੂਲ ਕੈਂਪਸ, ਕਲਾਸਰੂਮਾਂ, ਲੈਬਾਂ ਅਤੇ ਸਹੂਲਤਾਂ ਦੀਆਂ ਫੋਟੋਆਂ";
        coverImageUrl = "https://picsum.photos/seed/school1/800/600";
      },
      {
        id = 2;
        nameEn = "Annual Sports Day 2024";
        nameHi = "वार्षिक खेल दिवस 2024";
        namePa = "ਸਾਲਾਨਾ ਖੇਡ ਦਿਵਸ 2024";
        descriptionEn = "Highlights from the Annual Sports Day celebration held in January 2024";
        descriptionHi = "जनवरी 2024 में आयोजित वार्षिक खेल दिवस समारोह की मुख्य झलकियां";
        descriptionPa = "ਜਨਵਰੀ 2024 ਵਿੱਚ ਆਯੋਜਿਤ ਸਾਲਾਨਾ ਖੇਡ ਦਿਵਸ ਸਮਾਰੋਹ ਦੀਆਂ ਮੁੱਖ ਝਲਕੀਆਂ";
        coverImageUrl = "https://picsum.photos/seed/sports1/800/600";
      },
      {
        id = 3;
        nameEn = "Science Exhibition 2024";
        nameHi = "विज्ञान प्रदर्शनी 2024";
        namePa = "ਵਿਗਿਆਨ ਪ੍ਰਦਰਸ਼ਨੀ 2024";
        descriptionEn = "Students showcasing innovative projects at the Annual Science Exhibition";
        descriptionHi = "वार्षिक विज्ञान प्रदर्शनी में नवीन परियोजनाओं का प्रदर्शन करते विद्यार्थी";
        descriptionPa = "ਸਾਲਾਨਾ ਵਿਗਿਆਨ ਪ੍ਰਦਰਸ਼ਨੀ ਵਿੱਚ ਨਵੀਨ ਪ੍ਰੋਜੈਕਟ ਪ੍ਰਦਰਸ਼ਿਤ ਕਰਦੇ ਵਿਦਿਆਰਥੀ";
        coverImageUrl = "https://picsum.photos/seed/science1/800/600";
      },
      {
        id = 4;
        nameEn = "Independence Day 2024";
        nameHi = "स्वतंत्रता दिवस 2024";
        namePa = "ਆਜ਼ਾਦੀ ਦਿਵਸ 2024";
        descriptionEn = "Independence Day celebrations at school with flag hoisting and cultural programs";
        descriptionHi = "ध्वजारोहण और सांस्कृतिक कार्यक्रमों के साथ विद्यालय में स्वतंत्रता दिवस समारोह";
        descriptionPa = "ਝੰਡਾ ਲਹਿਰਾਉਣ ਅਤੇ ਸੱਭਿਆਚਾਰਕ ਪ੍ਰੋਗਰਾਮਾਂ ਨਾਲ ਸਕੂਲ ਵਿੱਚ ਆਜ਼ਾਦੀ ਦਿਵਸ ਸਮਾਰੋਹ";
        coverImageUrl = "https://picsum.photos/seed/iday1/800/600";
      },
    ];
  };

  public func samplePhotos() : [GalleryPhoto] {
    [
      { id = 1;  albumId = 1; imageUrl = "https://picsum.photos/seed/school1/800/600"; captionEn = "School Main Building";      captionHi = "विद्यालय की मुख्य इमारत";      captionPa = "ਸਕੂਲ ਦੀ ਮੁੱਖ ਇਮਾਰਤ" },
      { id = 2;  albumId = 1; imageUrl = "https://picsum.photos/seed/school2/800/600"; captionEn = "School Playground";         captionHi = "खेल का मैदान";                  captionPa = "ਖੇਡ ਦਾ ਮੈਦਾਨ" },
      { id = 3;  albumId = 1; imageUrl = "https://picsum.photos/seed/school3/800/600"; captionEn = "Computer Laboratory";       captionHi = "कंप्यूटर प्रयोगशाला";          captionPa = "ਕੰਪਿਊਟਰ ਲੈਬਾਰੇਟਰੀ" },
      { id = 4;  albumId = 1; imageUrl = "https://picsum.photos/seed/school4/800/600"; captionEn = "Science Laboratory";        captionHi = "विज्ञान प्रयोगशाला";           captionPa = "ਵਿਗਿਆਨ ਲੈਬਾਰੇਟਰੀ" },
      { id = 5;  albumId = 1; imageUrl = "https://picsum.photos/seed/school5/800/600"; captionEn = "Library";                   captionHi = "पुस्तकालय";                     captionPa = "ਲਾਇਬ੍ਰੇਰੀ" },
      { id = 6;  albumId = 1; imageUrl = "https://picsum.photos/seed/school6/800/600"; captionEn = "Smart Classroom";           captionHi = "स्मार्ट कक्षा";                captionPa = "ਸਮਾਰਟ ਕਲਾਸਰੂਮ" },
      { id = 7;  albumId = 2; imageUrl = "https://picsum.photos/seed/sports1/800/600"; captionEn = "100m Sprint Finals";        captionHi = "100 मीटर स्प्रिंट फाइनल";      captionPa = "100 ਮੀਟਰ ਸਪ੍ਰਿੰਟ ਫਾਈਨਲ" },
      { id = 8;  albumId = 2; imageUrl = "https://picsum.photos/seed/sports2/800/600"; captionEn = "Long Jump Competition";     captionHi = "लंबी कूद प्रतियोगिता";         captionPa = "ਲੰਮੀ ਛਾਲ ਮੁਕਾਬਲਾ" },
      { id = 9;  albumId = 2; imageUrl = "https://picsum.photos/seed/sports3/800/600"; captionEn = "Prize Distribution";        captionHi = "पुरस्कार वितरण";               captionPa = "ਇਨਾਮ ਵੰਡ" },
      { id = 10; albumId = 3; imageUrl = "https://picsum.photos/seed/science1/800/600"; captionEn = "Robotics Project";         captionHi = "रोबोटिक्स परियोजना";           captionPa = "ਰੋਬੋਟਿਕਸ ਪ੍ਰੋਜੈਕਟ" },
      { id = 11; albumId = 3; imageUrl = "https://picsum.photos/seed/science2/800/600"; captionEn = "Chemistry Experiment";     captionHi = "रसायन प्रयोग";                 captionPa = "ਕੈਮਿਸਟਰੀ ਪ੍ਰਯੋਗ" },
      { id = 12; albumId = 4; imageUrl = "https://picsum.photos/seed/iday1/800/600";    captionEn = "Flag Hoisting Ceremony";   captionHi = "ध्वजारोहण समारोह";             captionPa = "ਝੰਡਾ ਲਹਿਰਾਉਣ ਦੀ ਰਸਮ" },
      { id = 13; albumId = 4; imageUrl = "https://picsum.photos/seed/iday2/800/600";    captionEn = "Cultural Performance";     captionHi = "सांस्कृतिक प्रस्तुति";         captionPa = "ਸੱਭਿਆਚਾਰਕ ਪ੍ਰਦਰਸ਼ਨ" },
    ];
  };
};
