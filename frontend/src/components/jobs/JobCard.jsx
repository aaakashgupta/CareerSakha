import { useState } from "react";
import {
  MapPin,
  IndianRupee,
  Briefcase,
  Heart,
  ExternalLink,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

import JobDetailsDialog from "./JobDetailsDialog";

const JobCard = ({ job }) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Card
        onClick={() => setOpen(true)}
        className="group cursor-pointer border hover:border-indigo-500 transition-all duration-300 hover:shadow-xl rounded-2xl"
      >
        <CardContent className="p-6">
          {/* Company Header */}
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <img
                src={job.logo}
                alt={job.company}
                className="w-14 h-14 rounded-xl border object-contain p-2 bg-white"
              />

              <div>
                <h2 className="text-lg font-bold">{job.role}</h2>

                <p className="text-sm text-muted-foreground">
                  {job.company}
                </p>
              </div>
            </div>

            <Button
              variant="ghost"
              size="icon"
              onClick={(e) => e.stopPropagation()}
            >
              <Heart className="w-5 h-5" />
            </Button>
          </div>

          {/* Job Details */}
          <div className="mt-5 flex flex-wrap gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <MapPin size={16} />
              {job.location}
            </div>

            <div className="flex items-center gap-1">
              <IndianRupee size={16} />
              {job.salary}
            </div>

            <div className="flex items-center gap-1">
              <Briefcase size={16} />
              {job.type}
            </div>
          </div>

          {/* Skills */}
          <div className="mt-5 flex flex-wrap gap-2">
            {job.skills.map((skill, index) => (
              <Badge key={index} variant="secondary">
                {skill}
              </Badge>
            ))}
          </div>

          {/* Buttons */}
          <div className="mt-6 flex items-center justify-between">
            <Button
              variant="outline"
              onClick={(e) => e.stopPropagation()}
            >
              Save Job
            </Button>

            <Button
              asChild
              onClick={(e) => e.stopPropagation()}
            >
              <a
                href={job.applyLink}
                target="_blank"
                rel="noreferrer"
              >
                Apply Now
                <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
        </CardContent>
      </Card>

      <JobDetailsDialog
        open={open}
        onOpenChange={setOpen}
        job={job}
      />
    </>
  );
};

export default JobCard;