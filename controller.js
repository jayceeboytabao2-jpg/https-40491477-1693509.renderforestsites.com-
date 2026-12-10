import { StoreModel } from "./model.js";
import { StoreView } from "./view.js";

const StoreController = {
  init() {
    StoreView.renderBenefits(StoreModel.benefits);
    StoreView.renderReviews(StoreModel.reviews);
    StoreView.renderFooter(StoreModel.contact);
  }
};

StoreController.init();
