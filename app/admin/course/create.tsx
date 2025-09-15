import { Create, Datagrid, ImageField,FileInput, List, required, SimpleForm, TextField, TextInput } from "react-admin"
import { Button } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useNavigate } from "react-router-dom";
import { uploadToCloudinary } from "@/lib/upload";

export const CourseCreate=()=>{
      const navigate = useNavigate();
    
    return (
        <Create   transform={async (data: any) => {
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
                return data;
              }}>
            <SimpleForm >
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
                <TextInput source="title" validate={[required()]} label="Title"/>
                {/* <TextInput source="imageSrc"  validate={[required()]} label="Image"/> */}

                 <TextInput source="imageSrc" />
                {/* filled automatically after upload */}
                <FileInput source="imageFile" label="Upload image" accept="image/*">
                  <ImageField source="src" title="preview" />
                </FileInput>
            </SimpleForm>
        </Create>

    )
}

