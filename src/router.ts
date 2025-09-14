import { createBrowserRouter } from "react-router";
import ProcessImage from "./pages/ImageSubmission";
import ResultView from "./pages/ResultView";

const router = createBrowserRouter([
  {
    index: true,
    path: "/",
    Component: ProcessImage,
  },
  {
    path: "/result",
    Component: ResultView,
  }
])

export default router;