import Migration "migration";
import AuthLib "lib/auth";
import SchoolLib "lib/school";
import NewsLib "lib/news";
import EventsLib "lib/events";
import GalleryLib "lib/gallery";
import HomeworkLib "lib/homework";
import StaffLib "lib/staff";
import CbseLib "lib/cbse";
import ClubsLib "lib/clubs";
import NssLib "lib/nss";
import GuideLib "lib/guide";
import DisclosureLib "lib/disclosure";
import ClusterHeadLib "lib/clusterhead";
import EnrolmentLib "lib/enrolment";
import FeeLib "lib/fee";
import QuickLinkOrderLib "lib/quicklinkorder";
import MiscellaneousLib "lib/miscellaneous";
import EMagazineLib "lib/emagazine";
import ELibraryLib "lib/elibrary";
import SocialMediaLib "lib/social-media";
import HighlightsLib "lib/highlights";
import AlumniLib "lib/alumni";
import VisitorsLib "lib/visitors";
import SafetyLib "lib/safety";
import NoticeLib "lib/notice";


import List "mo:core/List";

import SchoolApi "mixins/school-api";
import NewsApi "mixins/news-api";
import EventsApi "mixins/events-api";
import GalleryApi "mixins/gallery-api";
import HomeworkApi "mixins/homework-api";
import StaffApi "mixins/staff-api";
import CbseApi "mixins/cbse-api";
import AuthApi "mixins/auth-api";
import ClubsApi "mixins/clubs-api";
import NssApi "mixins/nss-api";
import GuideApi "mixins/guide-api";
import DisclosureApi "mixins/disclosure-api";
import ClusterHeadApi "mixins/clusterhead-api";
import EnrolmentApi "mixins/enrolment-api";
import FeeApi "mixins/fee-api";
import QuickLinkOrderApi "mixins/quicklinkorder-api";
import MiscellaneousApi "mixins/miscellaneous-api";
import EMagazineApi "mixins/emagazine-api";
import ELibraryApi "mixins/elibrary-api";
import SocialMediaApi "mixins/social-media-api";
import HighlightsApi "mixins/highlights-api";
import AlumniApi "mixins/alumni-api";
import VisitorsApi "mixins/visitors-api";
import SafetyApi "mixins/safety-api";
import NoticeApi "mixins/notice-api";



(with migration = Migration.run)
actor {
  // --- Admin credentials ---
  let adminCredentials = List.singleton<AuthLib.Credentials>(AuthLib.defaultCredentials());

  // --- School info ---
  let schoolInfoStore = List.singleton<SchoolLib.SchoolInfo>(SchoolLib.defaultSchoolInfo());
  let principalMessageStore = List.singleton<SchoolLib.PrincipalMessage>(SchoolLib.defaultPrincipalMessage());

  // --- News ---
  let newsItems = List.fromArray<NewsLib.NewsItem>(NewsLib.sampleNewsItems());
  let newsCounter = List.singleton<Nat>(6);

  // --- Events ---
  let events = List.fromArray<EventsLib.Event>(EventsLib.sampleEvents());
  let eventsCounter = List.singleton<Nat>(6);

  // --- Gallery ---
  let albums = List.fromArray<GalleryLib.GalleryAlbum>(GalleryLib.sampleAlbums());
  let photos = List.fromArray<GalleryLib.GalleryPhoto>(GalleryLib.samplePhotos());
  let albumsCounter = List.singleton<Nat>(5);
  let photosCounter = List.singleton<Nat>(14);

  // --- Homework ---
  let homeworkItems = List.fromArray<HomeworkLib.HomeworkItem>(HomeworkLib.sampleHomeworkItems());
  let homeworkCounter = List.singleton<Nat>(17);

  // --- Staff ---
  let staffMembers = List.fromArray<StaffLib.StaffMember>(StaffLib.sampleStaffMembers());
  let staffCounter = List.singleton<Nat>(9);

  // --- CBSE Links ---
  let cbseLinks = List.fromArray<CbseLib.CbseLink>(CbseLib.sampleCbseLinks());
  let cbseCounter = List.singleton<Nat>(9);

  // --- Clubs ---
  let clubs = List.fromArray<ClubsLib.Club>(ClubsLib.sampleClubs());
  let clubsCounter = List.singleton<Nat>(5);

  // --- NSS ---
  let nssStore = List.singleton<NssLib.NssInfo>(NssLib.defaultNssInfo());

  // --- Guide ---
  let guideStore = List.singleton<GuideLib.GuideInfo>(GuideLib.defaultGuideInfo());

  // --- Mandatory Public Disclosure ---
  let disclosureDocs = List.fromArray<DisclosureLib.DisclosureDoc>(DisclosureLib.sampleDisclosureDocs());

  // --- Cluster Head ---
  let clusterSchools = List.fromArray<ClusterHeadLib.ClusterSchool>(ClusterHeadLib.sampleClusterSchools());
  let clusterCounter = List.singleton<Nat>(5);

  // --- Enrolment ---
  let enrolmentEntries = List.fromArray<EnrolmentLib.EnrolmentEntry>(EnrolmentLib.sampleEnrolment());

  // --- Fee Structure ---
  let feeEntries = List.fromArray<FeeLib.FeeEntry>(FeeLib.sampleFeeEntries());

  // --- Quick Link Orders ---
  let quickLinkOrders = List.fromArray<QuickLinkOrderLib.QuickLinkOrder>(QuickLinkOrderLib.defaultQuickLinkOrders());

  // --- Miscellaneous ---
  let miscStore = List.singleton<MiscellaneousLib.MiscellaneousInfo>(MiscellaneousLib.defaultMiscellaneous());

  // --- E Magazine Volumes ---
  let magazineVolumes = List.fromArray<EMagazineLib.MagazineVolume>(EMagazineLib.defaultVolumes());
  let magazineCounter = List.singleton<Nat>(4);

  // --- E-Library ---
  let elibraryResources = List.fromArray<ELibraryLib.ELibraryResource>(ELibraryLib.defaultResources());
  let elibraryCounter = List.singleton<Nat>(2);
  let elibraryPortal = List.singleton<ELibraryLib.ELibraryPortal>(ELibraryLib.defaultPortal());

  // --- Social Media Links ---
  let socialMediaLinks = List.fromArray<SocialMediaLib.SocialMediaLink>(SocialMediaLib.defaultLinks());

  // --- Highlights ---
  let highlights = List.fromArray<HighlightsLib.Highlight>(HighlightsLib.defaultHighlights());

  // --- Alumni ---
  let alumniRecords = List.empty<AlumniLib.AlumniRecord>();
  let alumniCounter = List.singleton<Nat>(1);

  // --- Site Visitor Counter ---
  let visitorCounter = List.singleton<Nat>(VisitorsLib.INITIAL_COUNT);

  // --- Safety Documents ---
  let safetyDocs = List.fromArray<SafetyLib.SafetyDocument>(SafetyLib.defaultSafetyDocs());
  let safetyCounter = List.singleton<Nat>(4);

  // --- Notice ---
  let noticeStore = List.singleton<NoticeLib.Notice>(NoticeLib.defaultNotice());

  // --- Mixins ---
  include SchoolApi(schoolInfoStore, principalMessageStore);
  include NewsApi(newsItems, newsCounter);
  include EventsApi(events, eventsCounter);
  include GalleryApi(albums, photos, albumsCounter, photosCounter);
  include HomeworkApi(homeworkItems, homeworkCounter);
  include StaffApi(staffMembers, staffCounter);
  include CbseApi(cbseLinks, cbseCounter);
  include AuthApi(adminCredentials);
  include ClubsApi(clubs, clubsCounter);
  include NssApi(nssStore);
  include GuideApi(guideStore);
  include DisclosureApi(disclosureDocs);
  include ClusterHeadApi(clusterSchools, clusterCounter);
  include EnrolmentApi(enrolmentEntries);
  include FeeApi(feeEntries);
  include QuickLinkOrderApi(quickLinkOrders);
  include MiscellaneousApi(miscStore);
  include EMagazineApi(magazineVolumes, magazineCounter);
  include ELibraryApi(elibraryResources, elibraryCounter, elibraryPortal);
  include SocialMediaApi(socialMediaLinks);
  include HighlightsApi(highlights);
  include AlumniApi(alumniRecords, alumniCounter);
  include VisitorsApi(visitorCounter);
  include SafetyApi(safetyDocs, safetyCounter);
  include NoticeApi(noticeStore);
};
