-- Create storage bucket for work submissions
INSERT INTO storage.buckets (id, name, public) 
VALUES ('work-submissions', 'work-submissions', false);

-- Create work_submissions table
CREATE TABLE public.work_submissions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  task_id UUID NOT NULL REFERENCES public.tasks(id) ON DELETE CASCADE,
  worker_id UUID NOT NULL,
  file_url TEXT NOT NULL,
  file_name TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  notes TEXT,
  submitted_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  reviewed_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.work_submissions ENABLE ROW LEVEL SECURITY;

-- RLS Policies for work_submissions
CREATE POLICY "Workers can insert their own submissions"
ON public.work_submissions
FOR INSERT
WITH CHECK (auth.uid() = worker_id);

CREATE POLICY "Workers can view their own submissions"
ON public.work_submissions
FOR SELECT
USING (auth.uid() = worker_id OR auth.uid() IN (
  SELECT user_id FROM public.tasks WHERE id = task_id
));

CREATE POLICY "Task owners can view submissions"
ON public.work_submissions
FOR SELECT
USING (auth.uid() IN (
  SELECT user_id FROM public.tasks WHERE id = task_id
));

CREATE POLICY "Task owners can update submission status"
ON public.work_submissions
FOR UPDATE
USING (auth.uid() IN (
  SELECT user_id FROM public.tasks WHERE id = task_id
));

-- Storage policies for work-submissions bucket
CREATE POLICY "Users can upload their own work submissions"
ON storage.objects
FOR INSERT
WITH CHECK (
  bucket_id = 'work-submissions' AND
  auth.uid()::text = (storage.foldername(name))[1]
);

CREATE POLICY "Users can view their own submissions"
ON storage.objects
FOR SELECT
USING (
  bucket_id = 'work-submissions' AND
  auth.uid()::text = (storage.foldername(name))[1]
);

CREATE POLICY "Task owners can view submissions"
ON storage.objects
FOR SELECT
USING (
  bucket_id = 'work-submissions'
);

-- Trigger for updated_at
CREATE TRIGGER update_work_submissions_updated_at
BEFORE UPDATE ON public.work_submissions
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();