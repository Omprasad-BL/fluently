
"use client"
import { Admin, Resource, defaultTheme } from "react-admin";
import simpleRestProvider from "ra-data-simple-rest";
import { createTheme } from "@mui/material/styles";
import { CssBaseline, GlobalStyles } from "@mui/material";
import { CourseList } from "./course/list";
import { CourseCreate } from "./course/create";
import { CourseEdit } from "./course/edit";

import { UnitCreate } from "./unit/create";
import { UnitList } from "./unit/list";
import { UnitEdit } from "./unit/edit";

import { LessonCreate } from "./lesson/create";
import { LessonList } from "./lesson/list";
import { LessonEdit } from "./lesson/edit";
import { ChallengeCreate } from "./challenge/create";

import { ChallengeList } from "./challenge/list";
import { ChallengeEdit } from "./challenge/edit";
import { ChallengeOptionList } from "./challengeOption/list";
import { ChallengeOptionEdit } from "./challengeOption/edit";
import { ChallengeOptionCreate } from "./challengeOption/create";


const dataProvider = simpleRestProvider("/api");

// TRYING NEW
// use history property to Admin as propnpm ru
// import { createBrowserHistory } from "history";
// const history = createBrowserHistory();
// history={history}

const theme = createTheme({
  ...defaultTheme,
  palette: {
    primary: { main: "#2563eb" },
    secondary: { main: "#9333ea" },
    background: {
      default: "#f8fafc",
      paper: "#ffffff"
    }
  },
  typography: {
    fontFamily: "'Inter', 'Roboto', sans-serif"
  }
});

const App = () => {
  return (
    <>
      <CssBaseline />
      <GlobalStyles
        styles={{
          /* App Bar */
          ".RaAppBar-root": {
            backgroundColor: "#2563eb",
            color: "#fff",
            fontWeight: "bold",
            boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
          },
          /* Sidebar menu items */
          ".RaMenuItemLink-root": {
            borderRadius: "8px",
            margin: "4px 8px"
          },
          ".RaMenuItemLink-active": {
            backgroundColor: "#e0f2fe"
          },
          /* List container */
          ".RaList-content": {
            backgroundColor: "#fff",
            borderRadius: "12px",
            padding: "16px",
            boxShadow: "0 1px 4px rgba(0,0,0,0.05)"
          },
          /* Datagrid header */
          ".RaDatagrid-headerCell": {
            fontWeight: "bold",
            backgroundColor: "#f3f4f6"
          },
          /* Datagrid hover */
          ".RaDatagrid-row:hover": {
            backgroundColor: "#e0f2fe"
          }
        }}
      />
      <Admin dataProvider={dataProvider} theme={theme} >
        <Resource
          name="courses"
          create={CourseCreate}
          list={CourseList}
          recordRepresentation="title"
          edit={CourseEdit}
        />
        <Resource
          name="units"
          create={UnitCreate}
          list={UnitList}
          recordRepresentation="title"
          edit={UnitEdit}
        />

         <Resource
          name="units"
          create={UnitCreate}
          list={UnitList}
          recordRepresentation="title"
          edit={UnitEdit}
        />
         <Resource
          name="lessons"
          create={LessonCreate}
          list={LessonList}
          recordRepresentation="title"
          edit={LessonEdit}
        />

        
        <Resource
        name="challenges"
        list={ChallengeList}
        create={ChallengeCreate}
        edit={ChallengeEdit}
        recordRepresentation="question"
      />
      
       <Resource
          name="challengeOptions"
          create={ChallengeOptionCreate}
          list={ChallengeOptionList}
          recordRepresentation="title"
          edit={ChallengeOptionEdit}
          options={{label:"Challenge Options"}}
        /> 
      </Admin>
    </>
  );
};

export default App;
