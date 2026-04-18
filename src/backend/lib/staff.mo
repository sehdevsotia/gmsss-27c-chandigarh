import StaffTypes "../types/staff";
import List "mo:core/List";

module {
  public type StaffMember = StaffTypes.StaffMember;

  public func listStaff(members : List.List<StaffMember>) : [StaffMember] {
    members.toArray();
  };

  public func getStaffMember(members : List.List<StaffMember>, id : Nat) : ?StaffMember {
    members.find(func(m) { m.id == id });
  };

  public func addStaffMember(
    members : List.List<StaffMember>,
    nextId : Nat,
    nameEn : Text,
    nameHi : Text,
    namePa : Text,
    designationEn : Text,
    designationHi : Text,
    designationPa : Text,
    subjectEn : Text,
    subjectHi : Text,
    subjectPa : Text,
    photoUrl : Text,
    order : Nat,
  ) : StaffMember {
    let newMember : StaffMember = { id = nextId; nameEn; nameHi; namePa; designationEn; designationHi; designationPa; subjectEn; subjectHi; subjectPa; photoUrl; order };
    members.add(newMember);
    newMember;
  };

  public func updateStaffMember(
    members : List.List<StaffMember>,
    id : Nat,
    nameEn : Text,
    nameHi : Text,
    namePa : Text,
    designationEn : Text,
    designationHi : Text,
    designationPa : Text,
    subjectEn : Text,
    subjectHi : Text,
    subjectPa : Text,
    photoUrl : Text,
    order : Nat,
  ) : Bool {
    var found = false;
    members.mapInPlace(
      func(m) {
        if (m.id == id) {
          found := true;
          { id; nameEn; nameHi; namePa; designationEn; designationHi; designationPa; subjectEn; subjectHi; subjectPa; photoUrl; order };
        } else {
          m;
        };
      }
    );
    found;
  };

  public func deleteStaffMember(members : List.List<StaffMember>, id : Nat) : Bool {
    let sizeBefore = members.size();
    let filtered = members.filter(func(m) { m.id != id });
    members.clear();
    members.append(filtered);
    members.size() < sizeBefore;
  };

  public func sampleStaffMembers() : [StaffMember] {
    [
      {
        id = 1;
        nameEn = "Dr. Rajesh Kumar"; nameHi = "डॉ. राजेश कुमार"; namePa = "ਡਾ. ਰਾਜੇਸ਼ ਕੁਮਾਰ";
        designationEn = "Principal"; designationHi = "प्राचार्य"; designationPa = "ਪ੍ਰਿੰਸੀਪਲ";
        subjectEn = "Administration"; subjectHi = "प्रशासन"; subjectPa = "ਪ੍ਰਬੰਧਨ";
        photoUrl = "https://ui-avatars.com/api/?name=Rajesh+Kumar&background=1a3a6b&color=c9a84c&size=128";
        order = 1;
      },
      {
        id = 2;
        nameEn = "Mrs. Sunita Sharma"; nameHi = "श्रीमती सुनीता शर्मा"; namePa = "ਸ਼੍ਰੀਮਤੀ ਸੁਨੀਤਾ ਸ਼ਰਮਾ";
        designationEn = "Vice Principal"; designationHi = "उप-प्राचार्य"; designationPa = "ਉਪ-ਪ੍ਰਿੰਸੀਪਲ";
        subjectEn = "English"; subjectHi = "अंग्रेज़ी"; subjectPa = "ਅੰਗਰੇਜ਼ੀ";
        photoUrl = "https://ui-avatars.com/api/?name=Sunita+Sharma&background=1a3a6b&color=c9a84c&size=128";
        order = 2;
      },
      {
        id = 3;
        nameEn = "Mr. Harpreet Singh"; nameHi = "श्री हरप्रीत सिंह"; namePa = "ਸ਼੍ਰੀ ਹਰਪ੍ਰੀਤ ਸਿੰਘ";
        designationEn = "Senior Science Teacher"; designationHi = "वरिष्ठ विज्ञान शिक्षक"; designationPa = "ਸੀਨੀਅਰ ਵਿਗਿਆਨ ਅਧਿਆਪਕ";
        subjectEn = "Physics"; subjectHi = "भौतिकी"; subjectPa = "ਭੌਤਿਕ ਵਿਗਿਆਨ";
        photoUrl = "https://ui-avatars.com/api/?name=Harpreet+Singh&background=1a3a6b&color=c9a84c&size=128";
        order = 3;
      },
      {
        id = 4;
        nameEn = "Mrs. Pooja Verma"; nameHi = "श्रीमती पूजा वर्मा"; namePa = "ਸ਼੍ਰੀਮਤੀ ਪੂਜਾ ਵਰਮਾ";
        designationEn = "Mathematics Teacher"; designationHi = "गणित शिक्षक"; designationPa = "ਗਣਿਤ ਅਧਿਆਪਕ";
        subjectEn = "Mathematics"; subjectHi = "गणित"; subjectPa = "ਗਣਿਤ";
        photoUrl = "https://ui-avatars.com/api/?name=Pooja+Verma&background=1a3a6b&color=c9a84c&size=128";
        order = 4;
      },
      {
        id = 5;
        nameEn = "Mr. Vikram Nair"; nameHi = "श्री विक्रम नायर"; namePa = "ਸ਼੍ਰੀ ਵਿਕਰਮ ਨਾਇਰ";
        designationEn = "Computer Science Teacher"; designationHi = "कंप्यूटर विज्ञान शिक्षक"; designationPa = "ਕੰਪਿਊਟਰ ਵਿਗਿਆਨ ਅਧਿਆਪਕ";
        subjectEn = "Computer Science"; subjectHi = "कंप्यूटर विज्ञान"; subjectPa = "ਕੰਪਿਊਟਰ ਵਿਗਿਆਨ";
        photoUrl = "https://ui-avatars.com/api/?name=Vikram+Nair&background=1a3a6b&color=c9a84c&size=128";
        order = 5;
      },
      {
        id = 6;
        nameEn = "Mrs. Meera Devi"; nameHi = "श्रीमती मीरा देवी"; namePa = "ਸ਼੍ਰੀਮਤੀ ਮੀਰਾ ਦੇਵੀ";
        designationEn = "Hindi Teacher"; designationHi = "हिंदी शिक्षक"; designationPa = "ਹਿੰਦੀ ਅਧਿਆਪਕ";
        subjectEn = "Hindi"; subjectHi = "हिंदी"; subjectPa = "ਹਿੰਦੀ";
        photoUrl = "https://ui-avatars.com/api/?name=Meera+Devi&background=1a3a6b&color=c9a84c&size=128";
        order = 6;
      },
      {
        id = 7;
        nameEn = "Mrs. Gurpreet Kaur"; nameHi = "श्रीमती गुरप्रीत कौर"; namePa = "ਸ਼੍ਰੀਮਤੀ ਗੁਰਪ੍ਰੀਤ ਕੌਰ";
        designationEn = "Social Science Teacher"; designationHi = "सामाजिक विज्ञान शिक्षक"; designationPa = "ਸਮਾਜਿਕ ਵਿਗਿਆਨ ਅਧਿਆਪਕ";
        subjectEn = "Social Science"; subjectHi = "सामाजिक विज्ञान"; subjectPa = "ਸਮਾਜਿਕ ਵਿਗਿਆਨ";
        photoUrl = "https://ui-avatars.com/api/?name=Gurpreet+Kaur&background=1a3a6b&color=c9a84c&size=128";
        order = 7;
      },
      {
        id = 8;
        nameEn = "Mr. Amandeep Singh"; nameHi = "श्री अमनदीप सिंह"; namePa = "ਸ਼੍ਰੀ ਅਮਨਦੀਪ ਸਿੰਘ";
        designationEn = "Physical Education"; designationHi = "शारीरिक शिक्षा"; designationPa = "ਸਰੀਰਕ ਸਿੱਖਿਆ";
        subjectEn = "Physical Education"; subjectHi = "शारीरिक शिक्षा"; subjectPa = "ਸਰੀਰਕ ਸਿੱਖਿਆ";
        photoUrl = "https://ui-avatars.com/api/?name=Amandeep+Singh&background=1a3a6b&color=c9a84c&size=128";
        order = 8;
      },
    ];
  };
};
