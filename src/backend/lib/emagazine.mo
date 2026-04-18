import EMagazineTypes "../types/emagazine";
import List "mo:core/List";

module {
  public type MagazineVolume = EMagazineTypes.MagazineVolume;

  public func listVolumes(volumes : List.List<MagazineVolume>) : [MagazineVolume] {
    volumes.toArray();
  };

  public func getVolume(volumes : List.List<MagazineVolume>, id : Nat) : ?MagazineVolume {
    volumes.find(func(v) { v.id == id });
  };

  public func addVolume(volumes : List.List<MagazineVolume>, counter : List.List<Nat>, titleEn : Text, titleHi : Text, titlePa : Text, url : Text) : MagazineVolume {
    let id = switch (counter.first()) {
      case (?n) n;
      case null 1;
    };
    let volume : MagazineVolume = { id; titleEn; titleHi; titlePa; url; enabled = true };
    volumes.add(volume);
    counter.clear();
    counter.add(id + 1);
    volume;
  };

  public func updateVolume(volumes : List.List<MagazineVolume>, id : Nat, titleEn : Text, titleHi : Text, titlePa : Text, url : Text, enabled : Bool) : Bool {
    var found = false;
    volumes.mapInPlace(
      func(v) {
        if (v.id == id) {
          found := true;
          { v with titleEn; titleHi; titlePa; url; enabled };
        } else {
          v;
        };
      }
    );
    found;
  };

  public func deleteVolume(volumes : List.List<MagazineVolume>, id : Nat) : Bool {
    let sizeBefore = volumes.size();
    let filtered = volumes.filter(func(v : MagazineVolume) : Bool = v.id != id);
    volumes.clear();
    volumes.append(filtered);
    volumes.size() < sizeBefore;
  };

  public func defaultVolumes() : [MagazineVolume] {
    [
      {
        id = 1;
        titleEn = "School Magazine Vol. 1 - 2022";
        titleHi = "विद्यालय पत्रिका खंड 1 - 2022";
        titlePa = "ਸਕੂਲ ਮੈਗਜ਼ੀਨ ਭਾਗ 1 - 2022";
        url = "https://drive.google.com/file/d/1BxiMVs0XRA5nwhAJLG6h0hplnmELTGa/view?usp=sharing";
        enabled = true;
      },
      {
        id = 2;
        titleEn = "School Magazine Vol. 2 - 2023";
        titleHi = "विद्यालय पत्रिका खंड 2 - 2023";
        titlePa = "ਸਕੂਲ ਮੈਗਜ਼ੀਨ ਭਾਗ 2 - 2023";
        url = "https://drive.google.com/file/d/1BxiMVs0XRA5nwhAJLG6h0hplnmELTGa/view?usp=sharing";
        enabled = true;
      },
      {
        id = 3;
        titleEn = "School Magazine Vol. 3 - 2024";
        titleHi = "विद्यालय पत्रिका खंड 3 - 2024";
        titlePa = "ਸਕੂਲ ਮੈਗਜ਼ੀਨ ਭਾਗ 3 - 2024";
        url = "https://drive.google.com/file/d/1BxiMVs0XRA5nwhAJLG6h0hplnmELTGa/view?usp=sharing";
        enabled = true;
      },
    ];
  };
};
