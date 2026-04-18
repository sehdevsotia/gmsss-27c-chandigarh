import QuickLinksTypes "../types/quicklinks";
import List "mo:core/List";

module {
  public type EnrolmentEntry = QuickLinksTypes.EnrolmentEntry;

  public func listEnrolment(entries : List.List<EnrolmentEntry>) : [EnrolmentEntry] {
    entries.toArray();
  };

  public func updateEnrolmentEntry(entries : List.List<EnrolmentEntry>, id : Nat, className : Text, section : Text, boys : Nat, girls : Nat, total : Nat) : Bool {
    var found = false;
    entries.mapInPlace(
      func(e) {
        if (e.id == id) {
          found := true;
          { e with className; section; boys; girls; total };
        } else {
          e;
        };
      }
    );
    found;
  };

  public func sampleEnrolment() : [EnrolmentEntry] {
    [
      { id = 1;  className = "Balvatika";  section = ""; boys = 40; girls = 38; total = 78;  order = 1  },
      { id = 2;  className = "Class I";    section = ""; boys = 45; girls = 42; total = 87;  order = 2  },
      { id = 3;  className = "Class II";   section = ""; boys = 42; girls = 40; total = 82;  order = 3  },
      { id = 4;  className = "Class III";  section = ""; boys = 40; girls = 39; total = 79;  order = 4  },
      { id = 5;  className = "Class IV";   section = ""; boys = 41; girls = 38; total = 79;  order = 5  },
      { id = 6;  className = "Class V";    section = ""; boys = 40; girls = 40; total = 80;  order = 6  },
      { id = 7;  className = "Class VI";   section = ""; boys = 38; girls = 37; total = 75;  order = 7  },
      { id = 8;  className = "Class VII";  section = ""; boys = 38; girls = 36; total = 74;  order = 8  },
      { id = 9;  className = "Class VIII"; section = ""; boys = 37; girls = 38; total = 75;  order = 9  },
      { id = 10; className = "Class IX";   section = ""; boys = 35; girls = 34; total = 69;  order = 10 },
      { id = 11; className = "Class X";    section = ""; boys = 35; girls = 35; total = 70;  order = 11 },
      { id = 12; className = "Class XI";   section = "Arts";       boys = 20; girls = 25; total = 45; order = 12 },
      { id = 13; className = "Class XI";   section = "Science";    boys = 25; girls = 20; total = 45; order = 13 },
      { id = 14; className = "Class XI";   section = "Vocational"; boys = 15; girls = 18; total = 33; order = 14 },
      { id = 15; className = "Class XII";  section = "Arts";       boys = 18; girls = 23; total = 41; order = 15 },
      { id = 16; className = "Class XII";  section = "Science";    boys = 22; girls = 18; total = 40; order = 16 },
      { id = 17; className = "Class XII";  section = "Vocational"; boys = 12; girls = 15; total = 27; order = 17 },
    ];
  };
};
