import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import {
  MapPin,
  IndianRupee,
  Briefcase,
  ExternalLink,
} from "lucide-react";

const JobDetailsDialog = ({ open, onOpenChange, job }) => {
  if (!job) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl rounded-2xl">

        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">
            {job.role}
          </DialogTitle>

          <DialogDescription className="text-base">
            {job.company}
          </DialogDescription>
        </DialogHeader>

        {/* Job Info */}
        <div className="grid md:grid-cols-3 gap-4 mt-4">

          <div className="flex items-center gap-2">
            <MapPin size={18} />
            <span>{job.location}</span>
          </div>

          <div className="flex items-center gap-2">
            <IndianRupee size={18} />
            <span>{job.salary}</span>
          </div>

          <div className="flex items-center gap-2">
            <Briefcase size={18} />
            <span>{job.type}</span>
          </div>

        </div>

        {/* Skills */}
        <div className="mt-6">
          <h3 className="font-semibold mb-3">
            Required Skills
          </h3>

          <div className="flex flex-wrap gap-2">
            {job.skills.map((skill, index) => (
              <Badge key={index}>
                {skill}
              </Badge>
            ))}
          </div>
        </div>

        {/* Job Description */}
        <div className="mt-6">
          <h3 className="font-semibold mb-3">
            Job Description
          </h3>

          <p className="text-muted-foreground leading-7">
            {job.description}
          </p>
        </div>

        {/* Responsibilities */}
        <div className="mt-6">
          <h3 className="font-semibold mb-3">
            Responsibilities
          </h3>

          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            {job.responsibilities?.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>

        {/* Requirements */}
        <div className="mt-6">
          <h3 className="font-semibold mb-3">
            Requirements
          </h3>

          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            {job.requirements?.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>

        {/* Benefits */}
        <div className="mt-6">
          <h3 className="font-semibold mb-3">
            Benefits
          </h3>

          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            {job.benefits?.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>

        {/* Apply Button */}
        <div className="mt-8 flex justify-end">
          <Button asChild>
            <a
              href={job.applyLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              Apply Now
              <ExternalLink className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </div>

      </DialogContent>
    </Dialog>
  );
};

export default JobDetailsDialog;