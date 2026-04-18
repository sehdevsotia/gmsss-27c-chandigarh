import QuickLinksTypes "../types/quicklinks";
import List "mo:core/List";

module {
  public type FeeEntry = QuickLinksTypes.FeeEntry;

  public func listFeeEntries(entries : List.List<FeeEntry>) : [FeeEntry] {
    entries.toArray();
  };

  public func updateFeeEntry(entries : List.List<FeeEntry>, id : Nat, amount : Nat, enabled : Bool) : Bool {
    var found = false;
    entries.mapInPlace(
      func(e) {
        if (e.id == id) {
          found := true;
          { e with amount; enabled };
        } else {
          e;
        };
      }
    );
    found;
  };

  public func sampleFeeEntries() : [FeeEntry] {
    [
      // Class 9 — Gen/SC/OBC categories only
      { id = 1;  class_ = "9";  category = "Gen Boy";               amount = 5000; enabled = true },
      { id = 2;  class_ = "9";  category = "SC Boy";                amount = 2000; enabled = true },
      { id = 3;  class_ = "9";  category = "OBC Boy";               amount = 4000; enabled = true },
      { id = 4;  class_ = "9";  category = "Gen Girl";              amount = 4500; enabled = true },
      { id = 5;  class_ = "9";  category = "SC Girl";               amount = 1500; enabled = true },
      { id = 6;  class_ = "9";  category = "OBC Girl";              amount = 3500; enabled = true },
      // Class 10 — Gen/SC/OBC categories only
      { id = 7;  class_ = "10"; category = "Gen Boy";               amount = 5000; enabled = true },
      { id = 8;  class_ = "10"; category = "SC Boy";                amount = 2000; enabled = true },
      { id = 9;  class_ = "10"; category = "OBC Boy";               amount = 4000; enabled = true },
      { id = 10; class_ = "10"; category = "Gen Girl";              amount = 4500; enabled = true },
      { id = 11; class_ = "10"; category = "SC Girl";               amount = 1500; enabled = true },
      { id = 12; class_ = "10"; category = "OBC Girl";              amount = 3500; enabled = true },
      // Class 11 — Arts stream
      { id = 13; class_ = "11"; category = "Arts - Gen Boy";        amount = 5500; enabled = true },
      { id = 14; class_ = "11"; category = "Arts - SC Boy";         amount = 2500; enabled = true },
      { id = 15; class_ = "11"; category = "Arts - OBC Boy";        amount = 4500; enabled = true },
      { id = 16; class_ = "11"; category = "Arts - Gen Girl";       amount = 5000; enabled = true },
      { id = 17; class_ = "11"; category = "Arts - SC Girl";        amount = 2000; enabled = true },
      { id = 18; class_ = "11"; category = "Arts - OBC Girl";       amount = 4000; enabled = true },
      // Class 11 — Science stream
      { id = 19; class_ = "11"; category = "Science - Gen Boy";     amount = 6000; enabled = true },
      { id = 20; class_ = "11"; category = "Science - SC Boy";      amount = 3000; enabled = true },
      { id = 21; class_ = "11"; category = "Science - OBC Boy";     amount = 5000; enabled = true },
      { id = 22; class_ = "11"; category = "Science - Gen Girl";    amount = 5500; enabled = true },
      { id = 23; class_ = "11"; category = "Science - SC Girl";     amount = 2500; enabled = true },
      { id = 24; class_ = "11"; category = "Science - OBC Girl";    amount = 4500; enabled = true },
      // Class 11 — Vocational stream
      { id = 25; class_ = "11"; category = "Vocational - Gen Boy";  amount = 6500; enabled = true },
      { id = 26; class_ = "11"; category = "Vocational - SC Boy";   amount = 3500; enabled = true },
      { id = 27; class_ = "11"; category = "Vocational - OBC Boy";  amount = 5500; enabled = true },
      { id = 28; class_ = "11"; category = "Vocational - Gen Girl"; amount = 6000; enabled = true },
      { id = 29; class_ = "11"; category = "Vocational - SC Girl";  amount = 3000; enabled = true },
      { id = 30; class_ = "11"; category = "Vocational - OBC Girl"; amount = 5000; enabled = true },
      // Class 12 — Arts stream
      { id = 31; class_ = "12"; category = "Arts - Gen Boy";        amount = 5500; enabled = true },
      { id = 32; class_ = "12"; category = "Arts - SC Boy";         amount = 2500; enabled = true },
      { id = 33; class_ = "12"; category = "Arts - OBC Boy";        amount = 4500; enabled = true },
      { id = 34; class_ = "12"; category = "Arts - Gen Girl";       amount = 5000; enabled = true },
      { id = 35; class_ = "12"; category = "Arts - SC Girl";        amount = 2000; enabled = true },
      { id = 36; class_ = "12"; category = "Arts - OBC Girl";       amount = 4000; enabled = true },
      // Class 12 — Science stream
      { id = 37; class_ = "12"; category = "Science - Gen Boy";     amount = 6000; enabled = true },
      { id = 38; class_ = "12"; category = "Science - SC Boy";      amount = 3000; enabled = true },
      { id = 39; class_ = "12"; category = "Science - OBC Boy";     amount = 5000; enabled = true },
      { id = 40; class_ = "12"; category = "Science - Gen Girl";    amount = 5500; enabled = true },
      { id = 41; class_ = "12"; category = "Science - SC Girl";     amount = 2500; enabled = true },
      { id = 42; class_ = "12"; category = "Science - OBC Girl";    amount = 4500; enabled = true },
      // Class 12 — Vocational stream
      { id = 43; class_ = "12"; category = "Vocational - Gen Boy";  amount = 6500; enabled = true },
      { id = 44; class_ = "12"; category = "Vocational - SC Boy";   amount = 3500; enabled = true },
      { id = 45; class_ = "12"; category = "Vocational - OBC Boy";  amount = 5500; enabled = true },
      { id = 46; class_ = "12"; category = "Vocational - Gen Girl"; amount = 6000; enabled = true },
      { id = 47; class_ = "12"; category = "Vocational - SC Girl";  amount = 3000; enabled = true },
      { id = 48; class_ = "12"; category = "Vocational - OBC Girl"; amount = 5000; enabled = true },
    ];
  };
};
