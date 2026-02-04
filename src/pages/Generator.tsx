import React, { useState } from "react";
import Title from "../components/Title";
import UploadZone from "../components/UploadZone";
function Generator() {
  //state creating
  const [name, setName] = useState("");
  const [productName, setProductName] = useState("");
  const [productDescription, setProductDescription] = useState("");
  const [aspectRatio, setAspectRatio] = useState("9:16");
  const [productImage, setProductImage] = useState<File | null>(null);
  const [modelImage, setModelImage] = useState<File | null>(null);
  const [userPrompt, setUserPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  //handler funcs
  //handler for file changes
  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    type: "product" | "model",
  ) => {
    //when the file is selected...
    if (e.target.files && e.target.files[0]) {
      if (type === "product") setProductImage(e.target.files[0]);
      else {
        setModelImage(e.target.files[0]);
      }
    }
  };
  //handler for form submissions
  const handleGenerate = async (e: React.FormEvent<HTMLFormElement>) => {
    //wil get back here after creating the backend server
    e.preventDefault();
  };
  return (
    <div className="min-h-screen text-white p-6 md:p-12 mt-28">
      <form onSubmit={handleGenerate} className="max-w-4xl mx-auto mb-40">
        <Title
          heading="Creating In-context Image"
          description="Upload your model and product images to generate stunning UGC, short-form videos and social media posts"
        />
        <div className="flex max-sm:flex-col items-start justify-between">
          {/* lef col */}
          <div className="flex flex-col w-full sm:max-w-60 gap-8 mt-8 mb-12">
            {/* upload zone 1 */}
            <UploadZone
              label="product image"
              file={productImage}
              onClear={() => setProductImage(null)}
              onChange={(e) => handleFileChange(e, "product")}
            />
            {/* upload zone 2 */}
            <UploadZone
              label="Model image"
              file={modelImage}
              onClear={() => setModelImage(null)}
              onChange={(e) => handleFileChange(e, "model")}
            />
          </div>
          {/* right col */}
          <div>
            <p>right col</p>
          </div>
        </div>
      </form>
    </div>
  );
}

export default Generator;
