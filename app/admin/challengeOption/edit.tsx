import {
  SimpleForm,
  Edit,
  TextInput,
  ReferenceInput,
  required,
  BooleanInput,
} from "react-admin";
import { Button } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useNavigate } from "react-router";

export const ChallengeOptionEdit = () => {
  const navigate = useNavigate();

  return (
    <Edit>
      <SimpleForm>
        {/* Back button */}
        <Button
          variant="outlined"
          color="primary"
          startIcon={<ArrowBackIcon />}
          sx={{ mb: 2 }}
          onClick={() => navigate(-1)} // Go to previous page
        >
          Back
        </Button>
        <TextInput source="text" validate={[required()]} label="Text" />
        <BooleanInput source="correct" label="Correct option" />
        <ReferenceInput source="challengeId" reference="challenges" />
        <TextInput source="imageSrc" label="Image URL" />
        {/* <TextInput
          source="audioSrc"
          label="Audio URL"
        /> */}
      </SimpleForm>
    </Edit>
  );
};
