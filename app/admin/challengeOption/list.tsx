import { Datagrid, List, TextField, ReferenceField, NumberField, BooleanField } from "react-admin";
import TruncatedUrlField from "../column";

export const ChallengeOptionList = () => {
  return (
    <List>
      <Datagrid rowClick="edit">
        <NumberField source="id" />
        <TextField source="text" />
        <BooleanField source="correct" />
        <ReferenceField source="challengeId" reference="challenges" />
        <TruncatedUrlField source="imageSrc" />
        {/* <TextField source="imageSrc" /> */}
        {/* <TextField source="audioSrc" /> */}
      </Datagrid>
    </List>
  );
};
