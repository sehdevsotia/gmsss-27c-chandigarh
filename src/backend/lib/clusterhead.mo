import QuickLinksTypes "../types/quicklinks";
import List "mo:core/List";

module {
  public type ClusterSchool = QuickLinksTypes.ClusterSchool;

  public func listClusterSchools(schools : List.List<ClusterSchool>) : [ClusterSchool] {
    schools.toArray();
  };

  public func addClusterSchool(schools : List.List<ClusterSchool>, nextId : Nat, school : ClusterSchool) : ClusterSchool {
    let newSchool : ClusterSchool = { school with id = nextId };
    schools.add(newSchool);
    newSchool;
  };

  public func updateClusterSchool(schools : List.List<ClusterSchool>, updated : ClusterSchool) : Bool {
    var found = false;
    schools.mapInPlace(
      func(s) {
        if (s.id == updated.id) {
          found := true;
          updated;
        } else {
          s;
        };
      }
    );
    found;
  };

  public func deleteClusterSchool(schools : List.List<ClusterSchool>, id : Nat) : Bool {
    let sizeBefore = schools.size();
    let filtered = schools.filter(func(s) { s.id != id });
    schools.clear();
    schools.append(filtered);
    schools.size() < sizeBefore;
  };

  public func sampleClusterSchools() : [ClusterSchool] {
    [
      { id = 1; schoolName = "Govt. High School Sector 26, Chandigarh";          principalName = "Mr. Suresh Kumar";   contactNo = "0172-2656001"; order = 1 },
      { id = 2; schoolName = "Govt. Middle School Sector 27, Chandigarh";        principalName = "Mrs. Anita Singh";   contactNo = "0172-2656002"; order = 2 },
      { id = 3; schoolName = "Govt. Primary School Sector 27B, Chandigarh";      principalName = "Mr. Ramesh Verma";   contactNo = "0172-2656003"; order = 3 },
      { id = 4; schoolName = "Govt. Model Primary School Sector 28, Chandigarh"; principalName = "Mrs. Kamla Devi";    contactNo = "0172-2656004"; order = 4 },
    ];
  };
};
