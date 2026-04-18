import ClusterHeadLib "../lib/clusterhead";
import List "mo:core/List";

mixin (
  clusterSchools : List.List<ClusterHeadLib.ClusterSchool>,
  clusterCounter : List.List<Nat>
) {
  public query func listClusterSchools() : async [ClusterHeadLib.ClusterSchool] {
    ClusterHeadLib.listClusterSchools(clusterSchools);
  };

  public func addClusterSchool(school : ClusterHeadLib.ClusterSchool) : async ClusterHeadLib.ClusterSchool {
    let nextId = switch (clusterCounter.first()) { case (?n) n; case null 1 };
    let added = ClusterHeadLib.addClusterSchool(clusterSchools, nextId, school);
    clusterCounter.clear();
    clusterCounter.add(nextId + 1);
    added;
  };

  public func updateClusterSchool(school : ClusterHeadLib.ClusterSchool) : async Bool {
    ClusterHeadLib.updateClusterSchool(clusterSchools, school);
  };

  public func deleteClusterSchool(id : Nat) : async Bool {
    ClusterHeadLib.deleteClusterSchool(clusterSchools, id);
  };
};
