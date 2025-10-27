import React, { useState } from "react";
import {
  Mail,
  UploadCloud,
  FileText,
  Image as ImageIcon,
  Loader2,
  Sun,
  Moon,
  Smartphone,
  Laptop,
  X,
  AlertCircle,
  Paperclip,
  Plus,
  Trash2,
  Send,
  PenSquare,
  Settings,
  Palette,
  Layout,
} from "lucide-react";

// -----------------------
// Reusable Components
// -----------------------

/**
 * A reusable, styled button component.
 */
function Button({ children, className = "", variant = "default", size = "default", ...props }) {
  const baseClasses =
    "inline-flex items-center justify-center rounded-lg font-semibold transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transform";

  const variantClasses = {
    default: "bg-blue-600 hover:bg-blue-700 text-white focus:ring-blue-500 dark:focus:ring-blue-400 shadow-md hover:shadow-lg",
    primary: "bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white focus:ring-blue-500 dark:focus:ring-purple-500 shadow-lg hover:shadow-xl hover:scale-105",
    outline: "border border-gray-300 bg-white hover:bg-gray-100 text-gray-700 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-gray-600 shadow-sm hover:shadow-md",
    ghost: "bg-transparent hover:bg-gray-100 text-gray-700 focus:ring-blue-500 dark:text-gray-300 dark:hover:bg-gray-700",
  };

  const sizeClasses = {
    default: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base",
    icon: "p-2",
  };

  return (
    <button
      {...props}
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
    >
      {children}
    </button>
  );
}

/**
 * A reusable card component with shadow and border.
 */
function Card({ children, className = "" }) {
  return (
    <div className={`rounded-2xl border border-gray-200 dark:border-gray-800 shadow-xl shadow-gray-200/50 dark:shadow-2xl dark:shadow-black/20 bg-white dark:bg-gray-800 overflow-hidden transition-all duration-300 ${className}`}>
      {children}
    </div>
  );
}

/**
 * Content wrapper for the Card component, provides padding.
 */
function CardContent({ children, className = "" }) {
  return <div className={`p-6 ${className}`}>{children}</div>;
}

/**
 * A helper component to add styled sections to the form.
 */
function FormSection({ title, icon, children }) {
  const Icon = icon || PenSquare;
  return (
    <section className="space-y-4">
      <div className="flex items-center space-x-2 pb-2 border-b border-gray-200 dark:border-gray-700 mb-4">
        <Icon className="w-5 h-5 text-purple-600 dark:text-purple-400" />
        <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100">{title}</h2>
      </div>
      <div className="space-y-6">{children}</div>
    </section>
  );
}


/**
 * A drag-and-drop file input component with preview.
 */
function FileInput({ label, accept, file, onChange, previewType = "file" }) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onChange({ target: { files: e.dataTransfer.files } });
    }
  };

  const handleChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      onChange(e);
    }
    e.target.value = null;
  };

  return (
    <div>
      <label htmlFor={`file-input-${label}`} className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">{label}</label>
      <div
        className={`relative flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer
          transition-all duration-200 ${isDragging 
            ? "border-blue-500 dark:border-blue-400 bg-blue-50 dark:bg-blue-900/30" 
            : "border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700/30 hover:bg-gray-100 dark:hover:bg-gray-700/50"}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <input
          type="file"
          id={`file-input-${label}`}
          accept={accept}
          onChange={handleChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />

        {file ? (
          previewType === "image" && file.type.startsWith("image/") ? (
            <img src={URL.createObjectURL(file)} alt="Preview" className="h-full w-full object-contain p-2 rounded-lg" />
          ) : (
            <div className="text-center text-gray-700 dark:text-gray-200 p-2">
              <FileText className="mx-auto h-8 w-8 mb-1" />
              <span className="text-sm font-medium break-all block">{file.name}</span>
            </div>
          )
        ) : (
          <div className="text-center text-gray-500 dark:text-gray-400">
            {previewType === "image" ? (
              <ImageIcon className="mx-auto h-8 w-8 mb-1" />
            ) : previewType === "file" ? (
              <FileText className="mx-auto h-8 w-8 mb-1" />
            ) : (
              <UploadCloud className="mx-auto h-8 w-8 mb-1" />
            )}
            <span className="text-sm font-medium">Click or drag file</span>
            <span className="text-xs">to upload</span>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * An alert message component for errors or success.
 */
function AlertMessage({ message, type = "error", onClose }) {
  if (!message) return null;

  const colors = {
    error: "bg-red-100 dark:bg-red-900/30 border-red-400 dark:border-red-600 text-red-700 dark:text-red-300",
    success: "bg-green-100 dark:bg-green-900/30 border-green-400 dark:border-green-600 text-green-700 dark:text-green-300",
  };

  return (
    <div className={`border rounded-lg p-4 mb-6 flex items-center justify-between shadow-md ${colors[type]}`} role="alert">
      <div className="flex items-center">
        <AlertCircle className="h-5 w-5 mr-3 flex-shrink-0" />
        <span className="font-medium">{message}</span>
      </div>
      <button onClick={onClose} className={`p-1 rounded-full ${type === 'error' ? 'hover:bg-red-200 dark:hover:bg-red-800/50' : 'hover:bg-green-200 dark:hover:bg-green-800/50'}`}>
        <X className="h-5 w-5" />
      </button>
    </div>
  );
}

/**
 * A helper component to style form inputs.
 */
const FormInput = ({ id, label, value, onChange, placeholder, className = "", ...props }) => (
  <div>
    {label && <label htmlFor={id} className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">{label}</label>}
    <input
      type="text"
      id={id}
      value={value}
      onChange={onChange}
      className={`w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-100 dark:focus:ring-blue-400 dark:focus:border-blue-400 transition-all duration-200 ${className}`}
      placeholder={placeholder}
      {...props}
    />
  </div>
);

/**
 * A helper component to style form textareas.
 */
const FormTextarea = ({ id, label, value, onChange, placeholder, rows = 6, className = "", ...props }) => (
  <div>
    {label && <label htmlFor={id} className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">{label}</label>}
    <textarea
      id={id}
      rows={rows}
      value={value}
      onChange={onChange}
      className={`w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-100 dark:focus:ring-blue-400 dark:focus:border-blue-400 transition-all duration-200 ${className}`}
      placeholder={placeholder}
      {...props}
    />
  </div>
);


// -----------------------
// Main Application Component
// -----------------------

function AIMailer() {
  // Form States
  const [logo, setLogo] = useState(null);
  const [banner, setBanner] = useState(null);
  const [subject, setSubject] = useState("");
  const [content, setContent] = useState(
    "Hello [Name],\n\nThis is a sample email generated by the Intellia AI Email Builder. We're excited to have you try this out!"
  );
  const [designPrompt, setDesignPrompt] = useState("");
  const [placementInstructions, setPlacementInstructions] = useState("");
  const [csvFile, setCsvFile] = useState(null);
  const [attachments, setAttachments] = useState([]);

  // Preview & UI States
  const [generatedHTML, setGeneratedHTML] = useState("");
  const [loading, setLoading] = useState(false);
  const [previewTheme, setPreviewTheme] = useState("light");
  const [previewView, setPreviewView] = useState("desktop");
  const [alertMessage, setAlertMessage] = useState(null);

  /**
   * Handles adding a new, empty attachment slot.
   */
  const handleAddAttachment = () => {
    setAttachments([...attachments, { id: Date.now(), file: null }]);
  };

  /**
   * Handles changing the file for a specific attachment slot.
   */
  const handleAttachmentChange = (id, file) => {
    setAttachments(
      attachments.map((att) => (att.id === id ? { ...att, file: file } : att))
    );
  };

  /**
   * Handles removing an attachment slot.
   */
  const handleRemoveAttachment = (id) => {
    setAttachments(attachments.filter((att) => att.id !== id));
  };


  /**
   * Handles the main email generation logic by calling the server.
   */
  const handleGenerate = async () => {
    setAlertMessage(null);
    if (!content || !subject) {
      setAlertMessage({ type: "error", text: "Please provide both Subject and Email Content." });
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("http://localhost:3000/generate-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          content,
          hasLogo: !!logo,
          hasBanner: !!banner,
          designPrompt, 
          placementInstructions,
        }),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.details || errData.error || "Server error");
      }

      const data = await res.json();
      let html = data.html || "<p>⚠️ No HTML generated.</p>";

      let finalHtml = html;
      if (logo) {
        const logoURL = URL.createObjectURL(logo);
        finalHtml = finalHtml.replace(
          /(<img[^>]*src=")[^"]*([^>]*alt="Intellia Logo"[^>]*>)/i,
          `$1${logoURL}$2`
        );
      }

      if (banner) {
        const bannerURL = URL.createObjectURL(banner);
        finalHtml = finalHtml.replace(
          /(<img[^>]*src=")[^"]*([^>]*alt="Banner"[^>]*>)/i,
          `$1${bannerURL}$2`
        );
      }

      setGeneratedHTML(finalHtml);
    } catch (err) {
      console.Error("Error generating email:", err);
      setAlertMessage({ type: "error", text: `Error generating email: ${err.message}` });
      setGeneratedHTML(""); // Clear preview on error
    } finally {
      setLoading(false);
    }
  };

  const togglePreviewTheme = () => setPreviewTheme(previewTheme === "light" ? "dark" : "light");
  const togglePreviewView = () => setPreviewView(previewView === "desktop" ? "mobile" : "desktop");

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-950 dark:to-blue-950 text-gray-900 dark:text-gray-100 p-4 md:p-8 font-sans transition-colors duration-300 relative overflow-hidden">
      {/* Background blobs for visual interest */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-purple-300 dark:bg-purple-800 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
      <div className="absolute top-0 right-0 w-80 h-80 bg-blue-300 dark:bg-blue-800 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-0 left-1/2 w-80 h-80 bg-pink-300 dark:bg-pink-800 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>


      <div className="max-w-4xl mx-auto relative z-10"> {/* Changed max-w-8xl to max-w-4xl for single column */}
        <header className="text-center mb-12">
          <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-700 dark:from-blue-400 dark:to-purple-500 inline-flex items-center drop-shadow-lg">
            <Mail className="w-12 h-12 mr-3 animate-pulse" />
            Our Mail Buddy
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 mt-3 font-light">Craft stunning, intelligent emails effortlessly</p>
        </header>

        <AlertMessage message={alertMessage?.text} type={alertMessage?.type} onClose={() => setAlertMessage(null)} />

        {/* --- LAYOUT CHANGED --- */}
        <div className="grid grid-cols-1 gap-8">
          
          {/* -------------------- */}
          {/* Left Section (Form)  */}
          {/* -------------------- */}
          <Card className="hover:scale-[1.005] active:scale-100 transition-transform duration-200">
            <CardContent className="space-y-8">
              
              <FormSection title="Email Content" icon={PenSquare}>
                <FormInput
                  id="subject"
                  label="Subject (Required)"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Your engaging subject line"
                />
                <FormTextarea
                  id="content"
                  label="Email Body (Required)"
                  rows={8}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Write your main email message here..."
                />
              </FormSection>

              <FormSection title="Visual Assets" icon={ImageIcon}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <FileInput label="Logo" accept="image/*" file={logo} onChange={(e) => setLogo(e.target.files[0])} previewType="image" />
                  <FileInput label="Banner" accept="image/*" file={banner} onChange={(e) => setBanner(e.target.files[0])} previewType="image" />
                </div>
              </FormSection>

              <FormSection title="Recipient & Attachments" icon={Paperclip}>
                {/* CSV Upload */}
                <div>
                  <FileInput 
                    label="CSV Recipient List (.csv)" 
                    accept=".csv, text/csv" 
                    file={csvFile} 
                    onChange={(e) => setCsvFile(e.target.files[0])} 
                    previewType="file" 
                  />
                </div>

                {/* Attachments Section */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Attachments (Optional)</label>
                  <div className="space-y-4">
                    {attachments.map((att, index) => (
                      <div key={att.id} className="flex items-center gap-2">
                        <div className="flex-grow">
                          <FileInput
                            label={`Attachment ${index + 1}`}
                            accept="*/*"
                            file={att.file}
                            onChange={(e) => handleAttachmentChange(att.id, e.target.files[0])}
                            previewType="file"
                          />
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleRemoveAttachment(att.id)}
                          className="mt-7 text-red-500 hover:bg-red-100 dark:hover:bg-red-900/50" 
                          title="Remove Attachment"
                        >
                          <Trash2 className="w-5 h-5" />
                        </Button>
                      </div>
                    ))}
                  </div>
                  <Button
                    variant="outline"
                    size="default"
                    onClick={handleAddAttachment}
                    className="mt-4 border-dashed hover:border-solid dark:border-gray-600 dark:hover:border-gray-500 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300"
                  >
                    <Plus className="w-4 h-4 mr-2" /> Add Attachment
                  </Button>
                </div>
              </FormSection>
              
              <FormSection title="AI Design Control" icon={Palette}>
                <FormTextarea
                  id="design-prompt"
                  label="Design Theme (Optional)"
                  rows={3}
                  value={designPrompt}
                  onChange={(e) => setDesignPrompt(e.target.value)}
                  placeholder="e.g., 'A vibrant tech theme with blue and green.' (Leave blank for default elegant design)"
                />
                <FormTextarea
                  id="placement-prompt"
                  label="Element Placement (Optional)"
                  rows={3}
                  value={placementInstructions}
                  onChange={(e) => setPlacementInstructions(e.target.value)}
                  placeholder="e.g., 'Logo at top-left, banner below subject.' (Leave blank for default layout)"
                />
              </FormSection>

              {/* Generate Button */}
              <Button onClick={handleGenerate} disabled={loading} className="w-full animate-bounce-subtle" variant="primary" size="lg">
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Generating Preview...
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-5 w-5" /> Generate Email Preview
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* ----------------------- */}
          {/* Right Section (Preview) */}
          {/* ----------------------- */}

          {/* --- CONDITIONALLY RENDERED PREVIEW --- */}
          {(loading || generatedHTML) && (
            <Card className="overflow-hidden lg:h-auto">
              <CardContent className="h-full flex flex-col p-0">
                <div className="flex justify-between items-center p-6 pb-4 border-b border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/30">
                  <h2 className="text-xl font-semibold dark:text-white inline-flex items-center gap-2">
                    <Layout className="w-5 h-5 text-blue-600 dark:text-blue-400" /> Live Preview
                  </h2>
                  <div className="flex gap-2">
                    <Button onClick={togglePreviewTheme} variant="outline" size="icon" title={`Switch to ${previewTheme === 'light' ? 'Dark' : 'Light'} Mode`}>
                      {previewTheme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                    </Button>
                    <Button onClick={togglePreviewView} variant="outline" size="icon" title={`Switch to ${previewView === 'desktop' ? 'Mobile' : 'Desktop'} View`}>
                      {previewView === "desktop" ? <Smartphone className="w-5 h-5" /> : <Laptop className="w-5 h-5" />}
                    </Button>
                  </div>
                </div>

                {/* Preview Window */}
                <div
                  className={`mx-auto border-2 rounded-lg shadow-inner overflow-hidden transition-all duration-300 ease-in-out flex flex-col flex-grow
                    ${previewView === "mobile" ? "w-[375px] max-w-full my-4" : "w-full"}
                    ${previewTheme === "dark" ? "border-gray-700 bg-gray-900" : "border-gray-300 bg-gray-100"}
                    ${generatedHTML ? 'p-0' : 'p-8'}
                  `}
                  style={{ height: previewView === "mobile" ? "667px" : "100%", minHeight: "500px" }}
                >
                  
                  {/* --- FAKE INBOX HEADER --- */}
                  <div className={`p-4 border-b ${previewTheme === 'dark' ? 'border-gray-700 bg-gray-800 text-gray-200' : 'border-gray-200 bg-white text-gray-700'}`}>
                    <div className="text-sm">
                      <span className="font-medium text-gray-500 dark:text-gray-400">From:</span> You &lt;you@example.com&gt;
                    </div>
                    <div className="text-sm mt-1">
                      <span className="font-medium text-gray-500 dark:text-gray-400">To:</span> [Recipient from CSV]
                    </div>
                    <div className="text-sm mt-2">
                      <strong className={`${previewTheme === 'dark' ? 'text-gray-100' : 'text-gray-900'}`}>
                        {subject || "(No Subject)"}
                      </strong>
                    </div>
                  </div>

                  {/* --- EMAIL BODY --- */}
                  <div className="flex-grow h-full overflow-y-auto">
                    {generatedHTML ? (
                      <iframe
                        title="Email Preview"
                        className="w-full h-full border-0"
                        style={{ colorScheme: previewTheme, backgroundColor: previewTheme === 'dark' ? '#1f2937' : '#ffffff' }}
                        srcDoc={generatedHTML}
                      />
                    ) : (
                      // This state is shown when loading=true but generatedHTML is still empty
                      <div className={`w-full h-full flex flex-col items-center justify-center p-8 text-center ${previewTheme === 'dark' ? 'text-gray-400 bg-gray-800' : 'text-gray-600 bg-white'}`}>
                        <Loader2 className="h-20 w-20 text-blue-500 dark:text-blue-400 animate-spin" />
                        <p className="mt-6 text-xl font-semibold">Generating your email...</p>
                        <p className="mt-2 text-md text-gray-500 dark:text-gray-400">The AI is working its magic!</p>
                      </div>
                    )}
                  </div>

                  {/* --- ATTACHMENTS PREVIEW --- */}
                  {attachments.filter(att => att.file).length > 0 && (
                    <div className={`p-4 border-t ${previewTheme === 'dark' ? 'border-gray-700 bg-gray-800 text-gray-200' : 'border-gray-200 bg-gray-50 text-gray-700'}`}>
                      <h4 className="text-sm font-semibold mb-3">Attachments ({attachments.filter(att => att.file).length})</h4>
                      <div className="flex flex-wrap gap-2">
                        {attachments.map((att) => (
                          att.file ? (
                            <div
                              key={att.id}
                              className={`flex items-center gap-2 p-2 rounded-full text-xs
                                ${previewTheme === 'dark' ? 'bg-gray-700 text-gray-100' : 'bg-gray-200 text-gray-800'}
                              `}
                            >
                              <Paperclip className="w-4 h-4 flex-shrink-0" />
                              <span className="truncate max-w-xs" title={att.file.name}>{att.file.name}</span>
                            </div>
                          ) : null
                        ))}
                      </div>
                    </div>
                  )}
                  
                </div>
              </CardContent>
            </Card>
          )}
          {/* --- END OF CONDITIONAL PREVIEW --- */}

        </div>
      </div>
    </div>
  );
}

/**
 * Main App export
 */
export default function App() {
  return <AIMailer />;
}

