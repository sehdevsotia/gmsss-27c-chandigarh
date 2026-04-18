import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface NoticeShared {
    id: bigint;
    contentEn: string;
    contentHi: string;
    contentPa: string;
    canvasSize: string;
    createdAt: string;
    isBold: boolean;
    isItalic: boolean;
    isUnderline: boolean;
    isEnabled: boolean;
    updatedAt: string;
    imageUrl?: string;
    fontFamily: string;
    textAlign: string;
    fontSize: string;
    titleEn: string;
    titleHi: string;
    titlePa: string;
    fontColor: string;
}
export type Timestamp = string;
export interface SocialMediaLink {
    url: string;
    displayName: string;
    platform: string;
}
export interface MagazineVolume {
    id: bigint;
    url: string;
    enabled: boolean;
    titleEn: string;
    titleHi: string;
    titlePa: string;
}
export interface NewsItem {
    id: Id;
    descriptionEn: string;
    descriptionHi: string;
    descriptionPa: string;
    isPublished: boolean;
    date: Timestamp;
    titleEn: string;
    titleHi: string;
    titlePa: string;
}
export interface SafetyDocument {
    id: bigint;
    url: string;
    order: bigint;
    year?: string;
    enabled: boolean;
    titleEn: string;
    titleHi: string;
    titlePa: string;
}
export interface GalleryAlbum {
    id: Id;
    coverImageUrl: string;
    nameEn: string;
    nameHi: string;
    namePa: string;
    descriptionEn: string;
    descriptionHi: string;
    descriptionPa: string;
}
export interface SchoolInfo {
    visionEn: string;
    visionHi: string;
    visionPa: string;
    name: string;
    email: string;
    address: string;
    aboutText: string;
    missionEn: string;
    missionHi: string;
    missionPa: string;
    achievementsEn: string;
    achievementsHi: string;
    achievementsPa: string;
    phone: string;
    taglineEn: string;
    taglineHi: string;
    taglinePa: string;
}
export interface HomeworkItem {
    id: Id;
    descriptionEn: string;
    descriptionHi: string;
    descriptionPa: string;
    dueDate: Timestamp;
    subjectEn: string;
    subjectHi: string;
    subjectPa: string;
    dateAssigned: Timestamp;
    className: string;
    titleEn: string;
    titleHi: string;
    titlePa: string;
}
export interface QuickLinkOrder {
    id: string;
    order: bigint;
    enabled: boolean;
    tabLabel: string;
}
export interface EnrolmentEntry {
    id: bigint;
    total: bigint;
    order: bigint;
    boys: bigint;
    section: string;
    girls: bigint;
    className: string;
}
export interface ClusterSchool {
    id: bigint;
    order: bigint;
    principalName: string;
    contactNo: string;
    schoolName: string;
}
export interface AlumniRecord {
    id: bigint;
    name: string;
    email: string;
    mobile: string;
    registeredAt: bigint;
    yearOfStudy: string;
    presentAddress: string;
}
export interface PrincipalMessage {
    nameEn: string;
    nameHi: string;
    namePa: string;
    messageEn: string;
    messageHi: string;
    messagePa: string;
    designationEn: string;
    designationHi: string;
    designationPa: string;
    photoUrl: string;
}
export interface GalleryPhoto {
    id: Id;
    imageUrl: string;
    captionEn: string;
    captionHi: string;
    captionPa: string;
    albumId: Id;
}
export interface DisclosureDoc {
    id: bigint;
    order: bigint;
    docLabelEn: string;
    docLabelHi: string;
    docLabelPa: string;
    pdfUrl: string;
}
export interface ELibraryResource {
    id: bigint;
    url: string;
    nameEn: string;
    nameHi: string;
    namePa: string;
    descriptionEn: string;
    descriptionHi: string;
    descriptionPa: string;
    enabled: boolean;
}
export interface Highlight {
    id: string;
    descriptionEn: string;
    descriptionHi: string;
    descriptionPa: string;
    order: bigint;
    icon: string;
    valueEn: string;
    valueHi: string;
    valuePa: string;
    titleEn: string;
    titleHi: string;
    titlePa: string;
}
export interface Event {
    id: Id;
    status: string;
    descriptionEn: string;
    descriptionHi: string;
    descriptionPa: string;
    date: Timestamp;
    imageUrl?: string;
    titleEn: string;
    titleHi: string;
    titlePa: string;
}
export interface MiscLink {
    url: string;
    linkLabel: string;
}
export interface FeeEntry {
    id: bigint;
    class: string;
    enabled: boolean;
    category: string;
    amount: bigint;
}
export interface NssInfo {
    descriptionEn: string;
    descriptionHi: string;
    descriptionPa: string;
    photo1Url: string;
    photo2Url: string;
}
export interface CbseLink {
    id: Id;
    url: string;
    title: string;
    order: bigint;
    description: string;
}
export interface MiscellaneousInfo {
    descriptionEn: string;
    descriptionHi: string;
    descriptionPa: string;
    links: Array<MiscLink>;
}
export interface StaffMember {
    id: Id;
    nameEn: string;
    nameHi: string;
    namePa: string;
    order: bigint;
    designationEn: string;
    designationHi: string;
    designationPa: string;
    photoUrl: string;
    subjectEn: string;
    subjectHi: string;
    subjectPa: string;
}
export interface GuideInfo {
    descriptionEn: string;
    descriptionHi: string;
    descriptionPa: string;
    photo1Url: string;
    photo2Url: string;
}
export type Id = bigint;
export interface Club {
    id: bigint;
    nameEn: string;
    nameHi: string;
    namePa: string;
    descriptionEn: string;
    descriptionHi: string;
    descriptionPa: string;
    order: bigint;
    photo1Url: string;
    photo2Url: string;
}
export interface backendInterface {
    addAlbum(nameEn: string, nameHi: string, namePa: string, descriptionEn: string, descriptionHi: string, descriptionPa: string, coverImageUrl: string): Promise<GalleryAlbum>;
    addCbseLink(link: CbseLink): Promise<CbseLink>;
    addClub(nameEn: string, nameHi: string, namePa: string, descriptionEn: string, descriptionHi: string, descriptionPa: string, photo1Url: string, photo2Url: string, order: bigint): Promise<Club>;
    addClusterSchool(school: ClusterSchool): Promise<ClusterSchool>;
    addELibraryResource(nameEn: string, nameHi: string, namePa: string, url: string, descriptionEn: string, descriptionHi: string, descriptionPa: string): Promise<ELibraryResource>;
    addEvent(titleEn: string, titleHi: string, titlePa: string, descriptionEn: string, descriptionHi: string, descriptionPa: string, date: string, status: string, imageUrl: string | null): Promise<Event>;
    addHighlight(id: string, icon: string, titleEn: string, titleHi: string, titlePa: string, valueEn: string, valueHi: string, valuePa: string, descriptionEn: string, descriptionHi: string, descriptionPa: string, order: bigint): Promise<Highlight>;
    addHomeworkItem(className: string, subjectEn: string, subjectHi: string, subjectPa: string, titleEn: string, titleHi: string, titlePa: string, descriptionEn: string, descriptionHi: string, descriptionPa: string, dateAssigned: string, dueDate: string): Promise<HomeworkItem>;
    addMagazineVolume(titleEn: string, titleHi: string, titlePa: string, url: string): Promise<MagazineVolume>;
    addNewsItem(titleEn: string, titleHi: string, titlePa: string, descriptionEn: string, descriptionHi: string, descriptionPa: string, date: string, isPublished: boolean): Promise<NewsItem>;
    addPhoto(albumId: bigint, imageUrl: string, captionEn: string, captionHi: string, captionPa: string): Promise<GalleryPhoto>;
    addSafetyDoc(titleEn: string, titleHi: string, titlePa: string, url: string, enabled: boolean, order: bigint, year: string): Promise<SafetyDocument>;
    addStaffMember(nameEn: string, nameHi: string, namePa: string, designationEn: string, designationHi: string, designationPa: string, subjectEn: string, subjectHi: string, subjectPa: string, photoUrl: string, order: bigint): Promise<StaffMember>;
    changeAdminPassword(currentPassword: string, newUsername: string, newPassword: string): Promise<boolean>;
    deleteAlbum(id: bigint): Promise<boolean>;
    deleteAlumniRecord(id: bigint): Promise<boolean>;
    deleteCbseLink(id: bigint): Promise<boolean>;
    deleteClub(id: bigint): Promise<boolean>;
    deleteClusterSchool(id: bigint): Promise<boolean>;
    deleteELibraryResource(id: bigint): Promise<boolean>;
    deleteEvent(id: bigint): Promise<boolean>;
    deleteHighlight(id: string): Promise<boolean>;
    deleteHomeworkItem(id: bigint): Promise<boolean>;
    deleteMagazineVolume(id: bigint): Promise<boolean>;
    deleteNewsItem(id: bigint): Promise<boolean>;
    deletePhoto(id: bigint): Promise<boolean>;
    deleteSafetyDoc(id: bigint): Promise<boolean>;
    deleteStaffMember(id: bigint): Promise<boolean>;
    getAlbum(id: bigint): Promise<GalleryAlbum | null>;
    getAlumniCount(): Promise<bigint>;
    getCbseLink(id: bigint): Promise<CbseLink | null>;
    getELibraryPortal(): Promise<{
        url: string;
        name: string;
    }>;
    getEvent(id: bigint): Promise<Event | null>;
    getGuideInfo(): Promise<GuideInfo>;
    getHighlights(): Promise<Array<Highlight>>;
    getHomeworkItem(id: bigint): Promise<HomeworkItem | null>;
    getMiscellaneous(): Promise<MiscellaneousInfo>;
    getNewsItem(id: bigint): Promise<NewsItem | null>;
    getNotice(): Promise<NoticeShared>;
    getNssInfo(): Promise<NssInfo>;
    getPhoto(id: bigint): Promise<GalleryPhoto | null>;
    getPrincipalMessage(): Promise<PrincipalMessage>;
    getQuickLinkOrders(): Promise<Array<QuickLinkOrder>>;
    getSchoolInfo(): Promise<SchoolInfo>;
    getSocialMediaLinks(): Promise<Array<SocialMediaLink>>;
    getStaffMember(id: bigint): Promise<StaffMember | null>;
    getVisitorCount(): Promise<bigint>;
    incrementAndGetVisitors(): Promise<bigint>;
    listAlbums(): Promise<Array<GalleryAlbum>>;
    listAlumni(): Promise<Array<AlumniRecord>>;
    listCbseLinks(): Promise<Array<CbseLink>>;
    listClubs(): Promise<Array<Club>>;
    listClusterSchools(): Promise<Array<ClusterSchool>>;
    listDisclosureDocs(): Promise<Array<DisclosureDoc>>;
    listELibraryResources(): Promise<Array<ELibraryResource>>;
    listEnrolment(): Promise<Array<EnrolmentEntry>>;
    listEvents(): Promise<Array<Event>>;
    listFeeEntries(): Promise<Array<FeeEntry>>;
    listHomework(): Promise<Array<HomeworkItem>>;
    listHomeworkByClass(className: string): Promise<Array<HomeworkItem>>;
    listMagazineVolumes(): Promise<Array<MagazineVolume>>;
    listNews(): Promise<Array<NewsItem>>;
    listPhotos(): Promise<Array<GalleryPhoto>>;
    listPhotosByAlbum(albumId: bigint): Promise<Array<GalleryPhoto>>;
    listSafetyDocs(): Promise<Array<SafetyDocument>>;
    listStaff(): Promise<Array<StaffMember>>;
    registerAlumni(name: string, mobile: string, yearOfStudy: string, presentAddress: string, email: string): Promise<AlumniRecord>;
    reorderHighlights(orders: Array<[string, bigint]>): Promise<void>;
    setNoticeEnabled(enabled: boolean): Promise<NoticeShared>;
    setQuickLinkEnabled(id: string, enabled: boolean): Promise<boolean>;
    updateAlbum(id: bigint, nameEn: string, nameHi: string, namePa: string, descriptionEn: string, descriptionHi: string, descriptionPa: string, coverImageUrl: string): Promise<boolean>;
    updateCbseLink(link: CbseLink): Promise<boolean>;
    updateClub(id: bigint, nameEn: string, nameHi: string, namePa: string, descriptionEn: string, descriptionHi: string, descriptionPa: string, photo1Url: string, photo2Url: string, order: bigint): Promise<boolean>;
    updateClusterSchool(school: ClusterSchool): Promise<boolean>;
    updateDisclosureDoc(id: bigint, docLabelEn: string, docLabelHi: string, docLabelPa: string, pdfUrl: string): Promise<boolean>;
    updateELibraryPortal(name: string, url: string): Promise<boolean>;
    updateELibraryResource(id: bigint, nameEn: string, nameHi: string, namePa: string, url: string, descriptionEn: string, descriptionHi: string, descriptionPa: string, enabled: boolean): Promise<boolean>;
    updateEnrolmentEntry(id: bigint, className: string, section: string, boys: bigint, girls: bigint, total: bigint): Promise<boolean>;
    updateEvent(id: bigint, titleEn: string, titleHi: string, titlePa: string, descriptionEn: string, descriptionHi: string, descriptionPa: string, date: string, status: string, imageUrl: string | null): Promise<boolean>;
    updateFeeEntry(id: bigint, amount: bigint, enabled: boolean): Promise<boolean>;
    updateGuideInfo(descriptionEn: string, descriptionHi: string, descriptionPa: string, photo1Url: string, photo2Url: string): Promise<void>;
    updateHighlight(id: string, icon: string, titleEn: string, titleHi: string, titlePa: string, valueEn: string, valueHi: string, valuePa: string, descriptionEn: string, descriptionHi: string, descriptionPa: string, order: bigint): Promise<boolean>;
    updateHomeworkItem(id: bigint, className: string, subjectEn: string, subjectHi: string, subjectPa: string, titleEn: string, titleHi: string, titlePa: string, descriptionEn: string, descriptionHi: string, descriptionPa: string, dateAssigned: string, dueDate: string): Promise<boolean>;
    updateMagazineVolume(id: bigint, titleEn: string, titleHi: string, titlePa: string, url: string, enabled: boolean): Promise<boolean>;
    updateMiscellaneous(descriptionEn: string, descriptionHi: string, descriptionPa: string, links: Array<MiscLink>): Promise<void>;
    updateNewsItem(id: bigint, titleEn: string, titleHi: string, titlePa: string, descriptionEn: string, descriptionHi: string, descriptionPa: string, date: string, isPublished: boolean): Promise<boolean>;
    updateNotice(titleEn: string, titleHi: string, titlePa: string, contentEn: string, contentHi: string, contentPa: string, fontSize: string, fontColor: string, isBold: boolean, isItalic: boolean, isUnderline: boolean, imageUrl: string | null, canvasSize: string, fontFamily: string, textAlign: string): Promise<NoticeShared>;
    updateNssInfo(descriptionEn: string, descriptionHi: string, descriptionPa: string, photo1Url: string, photo2Url: string): Promise<void>;
    updatePhoto(id: bigint, albumId: bigint, imageUrl: string, captionEn: string, captionHi: string, captionPa: string): Promise<boolean>;
    updatePrincipalMessage(nameEn: string, nameHi: string, namePa: string, designationEn: string, designationHi: string, designationPa: string, messageEn: string, messageHi: string, messagePa: string, photoUrl: string): Promise<void>;
    updateQuickLinkOrder(id: string, order: bigint): Promise<boolean>;
    updateSafetyDoc(id: bigint, titleEn: string, titleHi: string, titlePa: string, url: string, enabled: boolean, order: bigint, year: string): Promise<boolean>;
    updateSchoolInfo(name: string, taglineEn: string, taglineHi: string, taglinePa: string, address: string, phone: string, email: string, aboutText: string, visionEn: string, visionHi: string, visionPa: string, missionEn: string, missionHi: string, missionPa: string, achievementsEn: string, achievementsHi: string, achievementsPa: string): Promise<void>;
    updateSocialMediaLinks(links: Array<SocialMediaLink>): Promise<void>;
    updateStaffMember(id: bigint, nameEn: string, nameHi: string, namePa: string, designationEn: string, designationHi: string, designationPa: string, subjectEn: string, subjectHi: string, subjectPa: string, photoUrl: string, order: bigint): Promise<boolean>;
    verifyAdmin(username: string, password: string): Promise<boolean>;
}
