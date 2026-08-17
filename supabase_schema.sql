-- =========================================================================
-- جدول قاعدة بيانات بطاقات الدعوة والمدعوين لزفاف كنان وسدرة
-- Kenan & Sidra Wedding RSVP & Guest List Schema for Supabase
-- =========================================================================

-- 1. إنشاء جدول الردود وتأكيدات الحضور (rsvps)
CREATE TABLE IF NOT EXISTS public.rsvps (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name TEXT NOT NULL,
    attending BOOLEAN NOT NULL DEFAULT true,
    guest_count INTEGER NOT NULL DEFAULT 1,
    dietary TEXT DEFAULT 'None',
    message TEXT DEFAULT '',
    ticket_code TEXT NOT NULL UNIQUE,
    checked_in BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. تفعيل سياسات الأمان (Row Level Security - RLS)
ALTER TABLE public.rsvps ENABLE ROW LEVEL SECURITY;

-- 3. السماح لأي ضيف بتقديم تأكيد الحضور (Insert Policy)
CREATE POLICY "Allow public RSVP submission" 
ON public.rsvps 
FOR INSERT 
TO anon, authenticated 
WITH CHECK (true);

-- 4. السماح بقراءة القائمة للوحة التحكم (Select Policy)
CREATE POLICY "Allow public read for RSVPs" 
ON public.rsvps 
FOR SELECT 
TO anon, authenticated 
USING (true);

-- 5. السماح للعروسين بتحديث حالة تسجيل الدخول بالباب (Update Policy)
CREATE POLICY "Allow public update for check-in" 
ON public.rsvps 
FOR UPDATE 
TO anon, authenticated 
USING (true);

-- 6. السماح بالحذف من اللوحة (Delete Policy)
CREATE POLICY "Allow public delete for RSVPs" 
ON public.rsvps 
FOR DELETE 
TO anon, authenticated 
USING (true);

-- 7. تفعيل التحديث الفوري المباشر (Realtime Replication)
ALTER PUBLICATION supabase_realtime ADD TABLE public.rsvps;
