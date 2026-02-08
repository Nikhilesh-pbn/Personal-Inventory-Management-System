import React from "react";
import AllItemsSection from "../../../pages/AllItemsSection";
import AddNewItem from "../../../pages/AddNewItem";
import FoodPantrySection from "../../../pages/FoodPantrySection";
import DigitalDocsSection from "../../../pages/DigitalDocsSection";
import PhotosSection from "../../../pages/PhotosSection";
import GadgetsSection from "../../../pages/GadgetsSection";
import DatesSection from "../../../pages/DatesSection";
import ReportsSection from "../../../pages/ReportsSection";
import SettingsSection from "../../../pages/SettingsSection";

const allComponents = {
  allpersonalitems: AllItemsSection,
  viewall: AllItemsSection,
  addnewitems: AddNewItem,
  itemscategories: AllItemsSection,
  storagelocations: AllItemsSection,

  "food&pantry": FoodPantrySection,
  expiryalerts: FoodPantrySection,
  pantrylists: FoodPantrySection,

  digitaldocuments: DigitalDocsSection,
  certificates: DigitalDocsSection,
  importantpapers: DigitalDocsSection,
  "receipts&warranties": DigitalDocsSection,

  "photos&memories": PhotosSection,
  "electronics&gadgets": GadgetsSection,
  "importantdates&remainders": DatesSection,

  "reports&insights": ReportsSection,
  itemdistribution: ReportsSection,
  valuesummary: ReportsSection,

  systemsettings: SettingsSection,
};

const Herosection = ({ activeTab = "viewall", searchResults = [] }) => {
  if (Array.isArray(searchResults) && searchResults.length > 0) {
   
    const SearchComp = AllItemsSection;
    return <SearchComp searchResults={searchResults} />;
  }
  const SelectedComp = allComponents[activeTab] || AllItemsSection;
  return <SelectedComp />; 
};

export default Herosection;
