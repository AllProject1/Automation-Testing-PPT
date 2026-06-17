import { createBrowserRouter } from "react-router";
import Root from "./components/Root";
import PresentationView from "./components/PresentationView";
import SupplementaryMaterials from "./components/SupplementaryMaterials";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: PresentationView },
      { path: "materials", Component: SupplementaryMaterials },
    ],
  },
]);
