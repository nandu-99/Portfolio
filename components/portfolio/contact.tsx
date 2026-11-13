"use client";

import { useState } from "react";
import { IconArrowUpRight, IconBrandGithub, IconBrandLinkedin, IconCheck, IconCopy, IconDownload } from "@tabler/icons-react";
import ContactForm from "./contact-form";
import { resumeUrl } from "./story-types";

export default function Contact() {
  const [copied, setCopied] = useState("");
  async function copy() { try { await navigator.clipboard.writeText("vivekananda.99666@gmail.com"); setCopied("Email copied"); } catch { setCopied("vivekananda.99666@gmail.com"); } }
  return <main className="dock3-contact dock3-container dock3-main" id="contact" aria-labelledby="contact-heading"><div className="dock3-page-heading"><p className="dock3-eyebrow">The next conversation</p><h1 id="contact-heading" tabIndex={-1}>Let’s talk<span>.</span></h1><p>I’m open to software engineering opportunities and conversations about useful things we could build together.</p></div><div className="dock3-contact-layout"><div><div className="dock3-contact-actions"><a className="dock3-email-link" href="mailto:vivekananda.99666@gmail.com"><span>Say hello</span>vivekananda.99666@gmail.com<IconArrowUpRight size={27}/></a><div className="dock3-email-copy"><button onClick={copy}>{copied === "Email copied" ? <IconCheck size={17}/> : <IconCopy size={17}/>}Copy email</button><span role="status">{copied}</span></div></div><div className="dock3-contact-links"><a href="https://linkedin.com/in/vivekananda-pottabathini" target="_blank" rel="noopener noreferrer"><IconBrandLinkedin size={21}/><span>LinkedIn<small>Start a conversation</small></span><IconArrowUpRight size={18}/></a><a href="https://github.com/nandu-99" target="_blank" rel="noopener noreferrer"><IconBrandGithub size={21}/><span>GitHub<small>Look through the code</small></span><IconArrowUpRight size={18}/></a><a href={resumeUrl} download><IconDownload size={21}/><span>Resume<small>The slightly more formal version</small></span><IconArrowUpRight size={18}/></a></div><p className="dock3-contact-note">A good conversation is a good place to start.</p></div><ContactForm/></div></main>;
}
