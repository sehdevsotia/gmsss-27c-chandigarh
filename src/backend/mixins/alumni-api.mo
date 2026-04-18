import AlumniLib "../lib/alumni";
import List "mo:core/List";
import Time "mo:core/Time";

mixin (
  alumniRecords : List.List<AlumniLib.AlumniRecord>,
  alumniCounter : List.List<Nat>,
) {
  public query func listAlumni() : async [AlumniLib.AlumniRecord] {
    AlumniLib.listAlumni(alumniRecords);
  };

  public func registerAlumni(
    name : Text,
    mobile : Text,
    yearOfStudy : Text,
    presentAddress : Text,
    email : Text,
  ) : async AlumniLib.AlumniRecord {
    AlumniLib.addAlumni(alumniRecords, alumniCounter, name, mobile, yearOfStudy, presentAddress, email, Time.now());
  };

  public func deleteAlumniRecord(id : Nat) : async Bool {
    AlumniLib.deleteAlumni(alumniRecords, id);
  };

  public query func getAlumniCount() : async Nat {
    AlumniLib.getAlumniCount(alumniRecords);
  };
};
