import Map "mo:core/Map";
import Nat "mo:core/Nat";
import List "mo:core/List";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import MixinStorage "blob-storage/Mixin";
import ExternalBlob "blob-storage/Storage";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";

actor {
  // Metadata Types
  public type PortfolioInfo = {
    name : Text;
    tagline : Text;
    bio : Text;
    profileImage : ?ExternalBlob.ExternalBlob;
    resume : ?ExternalBlob.ExternalBlob;
  };

  // Content Types
  public type Project = {
    id : Nat;
    title : Text;
    description : Text;
    image : ?ExternalBlob.ExternalBlob;
    liveUrl : Text;
    githubUrl : Text;
    tags : [Text];
    displayOrder : Nat;
  };

  public type Video = {
    id : Nat;
    title : Text;
    description : Text;
    videoUrl : Text;
    thumbnail : ?ExternalBlob.ExternalBlob;
    category : Text;
  };

  public type FileItem = {
    id : Nat;
    name : Text;
    description : Text;
    file : ExternalBlob.ExternalBlob;
    fileType : Text;
    fileSize : Text;
  };

  public type SocialLink = {
    id : Nat;
    platform : Text;
    url : Text;
    iconName : Text;
  };

  public type Skill = {
    id : Nat;
    name : Text;
    level : Nat; // 0-100
    category : Text; // frontend/backend/other
  };

  public type UserProfile = {
    name : Text;
    // Additional user metadata can be added here
  };

  // Compare function for Project
  module Project {
    public func compare(p1 : Project, p2 : Project) : Order.Order {
      Nat.compare(p1.displayOrder, p2.displayOrder);
    };
  };

  // State
  var nextId = 0;
  var portfolioInfo : ?PortfolioInfo = null;

  let userProfiles = Map.empty<Principal, UserProfile>();

  // Centralized Data Store for all collections
  type DataStore = {
    projectStore : Map.Map<Nat, Project>;
    videoStore : Map.Map<Nat, Video>;
    fileStore : Map.Map<Nat, FileItem>;
    socialLinkStore : Map.Map<Nat, SocialLink>;
    skillStore : Map.Map<Nat, Skill>;
  };

  var dataStore : DataStore = {
    projectStore = Map.empty<Nat, Project>();
    videoStore = Map.empty<Nat, Video>();
    fileStore = Map.empty<Nat, FileItem>();
    socialLinkStore = Map.empty<Nat, SocialLink>();
    skillStore = Map.empty<Nat, Skill>();
  };

  let accessControlState = AccessControl.initState();
  include MixinStorage();
  include MixinAuthorization(accessControlState);

  // Helper function to generate new IDs
  func getAndIncrementId() : Nat {
    let id = nextId;
    nextId += 1;
    id;
  };

  //-----------------
  // User Profiles
  //-----------------
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  //-----------------
  // Portfolio Info
  //-----------------
  public query func getPortfolioInfo() : async ?PortfolioInfo {
    portfolioInfo;
  };

  public shared ({ caller }) func setPortfolioInfo(
    name : Text,
    tagline : Text,
    bio : Text,
    profileImage : ?ExternalBlob.ExternalBlob,
    resume : ?ExternalBlob.ExternalBlob,
  ) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admin can update portfolio info ");
    };

    portfolioInfo := ?{
      name;
      tagline;
      bio;
      profileImage;
      resume;
    };
  };

  //-----------------
  // Projects
  //-----------------
  public query func getAllProjects() : async [Project] {
    dataStore.projectStore.values().toArray().sort();
  };

  public query func getProject(id : Nat) : async ?Project {
    dataStore.projectStore.get(id);
  };

  public shared ({ caller }) func createProject(
    title : Text,
    description : Text,
    image : ?ExternalBlob.ExternalBlob,
    liveUrl : Text,
    githubUrl : Text,
    tags : [Text],
    displayOrder : Nat,
  ) : async Project {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admin can create projects");
    };

    let id = getAndIncrementId();

    let project : Project = {
      id;
      title;
      description;
      image;
      liveUrl;
      githubUrl;
      tags;
      displayOrder;
    };

    dataStore.projectStore.add(id, project);
    project;
  };

  public shared ({ caller }) func updateProject(
    id : Nat,
    title : Text,
    description : Text,
    image : ?ExternalBlob.ExternalBlob,
    liveUrl : Text,
    githubUrl : Text,
    tags : [Text],
    displayOrder : Nat,
  ) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admin can update projects");
    };

    switch (dataStore.projectStore.get(id)) {
      case (null) { Runtime.trap("Project not found") };
      case (?_) {
        let updatedProject : Project = {
          id;
          title;
          description;
          image;
          liveUrl;
          githubUrl;
          tags;
          displayOrder;
        };
        dataStore.projectStore.add(id, updatedProject);
      };
    };
  };

  public shared ({ caller }) func deleteProject(id : Nat) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admin can delete projects");
    };

    if (not dataStore.projectStore.containsKey(id)) {
      Runtime.trap("Project not found");
    };

    dataStore.projectStore.remove(id);
  };

  //-----------------
  // Videos/Courses
  //-----------------
  public query func getAllVideos() : async [Video] {
    dataStore.videoStore.values().toArray();
  };

  public query func getVideo(id : Nat) : async ?Video {
    dataStore.videoStore.get(id);
  };

  public shared ({ caller }) func createVideo(
    title : Text,
    description : Text,
    videoUrl : Text,
    thumbnail : ?ExternalBlob.ExternalBlob,
    category : Text,
  ) : async Video {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admin can create videos");
    };

    let id = getAndIncrementId();

    let video : Video = {
      id;
      title;
      description;
      videoUrl;
      thumbnail;
      category;
    };

    dataStore.videoStore.add(id, video);
    video;
  };

  public shared ({ caller }) func updateVideo(
    id : Nat,
    title : Text,
    description : Text,
    videoUrl : Text,
    thumbnail : ?ExternalBlob.ExternalBlob,
    category : Text,
  ) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admin can update videos");
    };

    switch (dataStore.videoStore.get(id)) {
      case (null) { Runtime.trap("Video not found") };
      case (?_) {
        let updatedVideo : Video = {
          id;
          title;
          description;
          videoUrl;
          thumbnail;
          category;
        };
        dataStore.videoStore.add(id, updatedVideo);
      };
    };
  };

  public shared ({ caller }) func deleteVideo(id : Nat) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admin can delete videos");
    };

    if (not dataStore.videoStore.containsKey(id)) {
      Runtime.trap("Video not found");
    };

    dataStore.videoStore.remove(id);
  };

  //-----------------
  // Files
  //-----------------
  public query func getAllFiles() : async [FileItem] {
    dataStore.fileStore.values().toArray();
  };

  public query func getFile(id : Nat) : async ?FileItem {
    dataStore.fileStore.get(id);
  };

  public shared ({ caller }) func createFile(
    name : Text,
    description : Text,
    file : ExternalBlob.ExternalBlob,
    fileType : Text,
    fileSize : Text,
  ) : async FileItem {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admin can create files");
    };

    let id = getAndIncrementId();

    let fileItem : FileItem = {
      id;
      name;
      description;
      file;
      fileType;
      fileSize;
    };

    dataStore.fileStore.add(id, fileItem);
    fileItem;
  };

  public shared ({ caller }) func updateFile(
    id : Nat,
    name : Text,
    description : Text,
    file : ExternalBlob.ExternalBlob,
    fileType : Text,
    fileSize : Text,
  ) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admin can update files");
    };

    switch (dataStore.fileStore.get(id)) {
      case (null) { Runtime.trap("File not found") };
      case (?_) {
        let updatedFile : FileItem = {
          id;
          name;
          description;
          file;
          fileType;
          fileSize;
        };
        dataStore.fileStore.add(id, updatedFile);
      };
    };
  };

  public shared ({ caller }) func deleteFile(id : Nat) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admin can delete files");
    };

    if (not dataStore.fileStore.containsKey(id)) {
      Runtime.trap("File not found");
    };

    dataStore.fileStore.remove(id);
  };

  //-----------------
  // Social Links
  //-----------------
  public query func getAllSocialLinks() : async [SocialLink] {
    dataStore.socialLinkStore.values().toArray();
  };

  public query func getSocialLink(id : Nat) : async ?SocialLink {
    dataStore.socialLinkStore.get(id);
  };

  public shared ({ caller }) func createSocialLink(
    platform : Text,
    url : Text,
    iconName : Text,
  ) : async SocialLink {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admin can create social links");
    };

    let id = getAndIncrementId();

    let socialLink : SocialLink = {
      id;
      platform;
      url;
      iconName;
    };

    dataStore.socialLinkStore.add(id, socialLink);
    socialLink;
  };

  public shared ({ caller }) func updateSocialLink(
    id : Nat,
    platform : Text,
    url : Text,
    iconName : Text,
  ) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admin can update social links");
    };

    switch (dataStore.socialLinkStore.get(id)) {
      case (null) { Runtime.trap("Social link not found") };
      case (?_) {
        let updatedLink : SocialLink = {
          id;
          platform;
          url;
          iconName;
        };
        dataStore.socialLinkStore.add(id, updatedLink);
      };
    };
  };

  public shared ({ caller }) func deleteSocialLink(id : Nat) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admin can delete social links");
    };

    if (not dataStore.socialLinkStore.containsKey(id)) {
      Runtime.trap("Social link not found");
    };

    dataStore.socialLinkStore.remove(id);
  };

  //-----------------
  // Skills
  //-----------------
  public query func getAllSkills() : async [Skill] {
    dataStore.skillStore.values().toArray();
  };

  public query func getSkill(id : Nat) : async ?Skill {
    dataStore.skillStore.get(id);
  };

  public shared ({ caller }) func createSkill(
    name : Text,
    level : Nat,
    category : Text,
  ) : async Skill {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admin can create skills");
    };

    let id = getAndIncrementId();

    let skill : Skill = {
      id;
      name;
      level;
      category;
    };

    dataStore.skillStore.add(id, skill);
    skill;
  };

  public shared ({ caller }) func updateSkill(
    id : Nat,
    name : Text,
    level : Nat,
    category : Text,
  ) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admin can update skills");
    };

    switch (dataStore.skillStore.get(id)) {
      case (null) { Runtime.trap("Skill not found") };
      case (?_) {
        let updatedSkill : Skill = {
          id;
          name;
          level;
          category;
        };
        dataStore.skillStore.add(id, updatedSkill);
      };
    };
  };

  public shared ({ caller }) func deleteSkill(id : Nat) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admin can delete skills");
    };

    if (not dataStore.skillStore.containsKey(id)) {
      Runtime.trap("Skill not found");
    };

    dataStore.skillStore.remove(id);
  };

  //-----------------
  // API Bundles
  //-----------------
  public type PortfolioDataBundle = {
    portfolioInfo : ?PortfolioInfo;
    projects : [Project];
    videos : [Video];
    files : [FileItem];
    socialLinks : [SocialLink];
    skills : [Skill];
  };

  public query func getFullPortfolioData() : async PortfolioDataBundle {
    {
      portfolioInfo;
      projects = dataStore.projectStore.values().toArray().sort();
      videos = dataStore.videoStore.values().toArray();
      files = dataStore.fileStore.values().toArray();
      socialLinks = dataStore.socialLinkStore.values().toArray();
      skills = dataStore.skillStore.values().toArray();
    };
  };
};
