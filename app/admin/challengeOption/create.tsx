// import { SimpleForm, Create, TextInput, ReferenceInput, required, BooleanInput } from "react-admin";

// export const ChallengeOptionCreate = () => {
//   return (
//     <Create>
//       <SimpleForm>
//         <TextInput
//           source="text"
//           validate={[required()]}
//           label="Text"
//         />
//         <BooleanInput
//           source="correct"
//           label="Correct option"
//         />
//         <ReferenceInput
//           source="challengeId"
//           reference="challenges"
//         />
//         <TextInput
//           source="imageSrc"
//           label="Image URL"
//         />
//         <TextInput
//           source="audioSrc"
//           label="Audio URL"
//         />
//       </SimpleForm>
//     </Create>
//   );
// };

// admin/challenge-options/CreateChallengeOption.tsx
import {
  Create,
  SimpleForm,
  TextInput,
  BooleanInput,
  NumberInput,
  ImageField,
  FileInput,
} from "react-admin";
import { Button } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { uploadToCloudinary } from "@/lib/upload";
import { useNavigate } from "react-router";

export const ChallengeOptionCreate = () => {
    const navigate = useNavigate();
  return (
    <Create
      transform={async (data: any) => {
        // If an admin picked a file, upload it first
        if (data.imageFile?.rawFile) {
          const url = await uploadToCloudinary(data.imageFile.rawFile);
          data.imageSrc = url;
        }
        // If you also upload audio:
        // if (data.audioFile?.rawFile) {
        //   const audioUrl = await uploadToCloudinary(data.audioFile.rawFile, "fluently/audio");
        //   data.audioSrc = audioUrl;
        // }

        delete data.imageFile;
        delete data.audioFile;
        return data;
      }}
    >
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
        <NumberInput source="challengeId" />
        <BooleanInput source="correct" />
        <TextInput source="text" />
        {/* <TextInput source="audioSrc" /> // optional if you upload audio elsewhere */}
        <TextInput source="imageSrc" />{" "}
        {/* filled automatically after upload */}
        <FileInput source="imageFile" label="Upload image" accept="image/*">
          <ImageField source="src"  title="preview" />
        </FileInput>
        {/* If you also want admin to upload audio:
        <FileInput source="audioFile" label="Upload audio" accept="audio/*">
          <FileField source="src" title="preview" />
        </FileInput> */}
      </SimpleForm>
    </Create>
  );
};
