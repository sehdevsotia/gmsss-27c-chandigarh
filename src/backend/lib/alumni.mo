import AlumniTypes "../types/alumni";
import List "mo:core/List";
import Order "mo:core/Order";

module {
  public type AlumniRecord = AlumniTypes.AlumniRecord;

  public func listAlumni(records : List.List<AlumniRecord>) : [AlumniRecord] {
    let arr = records.toArray();
    // Sort by registeredAt descending (most recent first)
    arr.sort(func(a : AlumniRecord, b : AlumniRecord) : Order.Order {
      if (a.registeredAt > b.registeredAt) #less
      else if (a.registeredAt < b.registeredAt) #greater
      else #equal
    });
  };

  public func addAlumni(
    records : List.List<AlumniRecord>,
    counter : List.List<Nat>,
    name : Text,
    mobile : Text,
    yearOfStudy : Text,
    presentAddress : Text,
    email : Text,
    registeredAt : Int,
  ) : AlumniRecord {
    let id = switch (counter.first()) {
      case (?n) n;
      case null 1;
    };
    let record : AlumniRecord = { id; name; mobile; yearOfStudy; presentAddress; email; registeredAt };
    records.add(record);
    counter.clear();
    counter.add(id + 1);
    record;
  };

  public func deleteAlumni(records : List.List<AlumniRecord>, id : Nat) : Bool {
    let sizeBefore = records.size();
    let filtered = records.filter(func(r : AlumniRecord) : Bool = r.id != id);
    records.clear();
    records.append(filtered);
    records.size() < sizeBefore;
  };

  public func getAlumniCount(records : List.List<AlumniRecord>) : Nat {
    records.size();
  };
};
