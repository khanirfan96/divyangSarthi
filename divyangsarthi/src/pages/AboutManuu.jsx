import { BookOpen, MapPin, Monitor } from 'lucide-react'
import InfoPage, { B, Eyebrow, JumpLink, Prose } from '../components/InfoPage'
import PhotoGallery from '../components/PhotoGallery'
import { MANUU_PHOTO_SLIDES } from '../constant/constant'

// About -> MANUU
export default function AboutManuu() {
    return (
        <InfoPage title="About MANUU">
            <section aria-labelledby="manuu-title" className="mt-10 sm:mt-12">
                <Eyebrow>A central university</Eyebrow>
                <h2 id="manuu-title" className="mt-2 text-3xl font-bold tracking-tight text-[#0f1a33] sm:text-4xl">
                    Maulana Azad National <span className="text-[#2c5a8c]">Urdu University</span>
                </h2>
                <p className="mt-3 flex items-center gap-1.5 text-xs text-slate-500">
                    <MapPin size={14} aria-hidden="true" />Hyderabad, India
                </p>
                <Prose className="mt-4">
                    <p>
                        <B>Maulana Azad National Urdu University (MANUU)</B> is a <B>central university</B> established by an Act of the Indian Parliament
                        in the year <B>1998</B>, with all India Jurisdiction, to promote and impart research, vocational and technical education through
                        regular and distance modes.
                    </p>
                    <p>
                        It is situated in the IT hub of the ever-active city of <B>Hyderabad</B>. The University has <B>7 Schools of Studies</B>, <B>19 departments</B>,
                        and <B>8 Colleges of Teacher Education</B>. It also has <B>five polytechnics</B>, <B>two satellite campuses</B>, <B>14 centres and
                        directorates</B> for education and research. By acknowledging the efforts of the university in research and
                        education, <B>National Assessment and Accreditation Council (NAAC)</B>, has awarded an <B>‘A+’ grade</B> to the University.
                    </p>
                </Prose>
                <JumpLink to="manuu-department">Explore CS &amp; IT</JumpLink>
            </section>

            <div className="mt-6">
                <PhotoGallery slides={MANUU_PHOTO_SLIDES} label="MANUU campus photos" photoAlt="MANUU campus photo" Icon={BookOpen} />
            </div>

            {/* Navy panel with the department name; the description beside it (below it on phones) */}
            <section id="manuu-department" aria-labelledby="manuu-department-title"
                className="mt-6 grid scroll-mt-20 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm md:grid-cols-[3fr_5fr]"
            >
                <div className="bg-linear-to-br from-[#16264a] to-[#24477a] p-6 sm:p-7">
                    <span className="grid h-11 w-11 place-items-center rounded-lg border border-white/15 bg-white/10 text-orange-200">
                        <Monitor size={22} aria-hidden="true" />
                    </span>
                    <div className="mt-6">
                        <Eyebrow light>School of Technology</Eyebrow>
                        <h2 id="manuu-department-title" className="mt-2 text-2xl font-bold leading-tight tracking-tight text-white sm:text-[27px]">
                            Department of Computer Science <span className="text-blue-200">&amp; Information Technology</span>
                        </h2>
                    </div>
                </div>
                <Prose className="p-6 sm:p-7">
                    <p>
                        Department of Computer Science &amp; Information Technology (CS &amp; IT) under the ‘School of Technology’ was established in 2006.
                        The department has state-of-the-art ICT infrastructure. At present, the department is offering <B>B.Tech</B>, <B>M.Tech</B>, <B>MCA</B>,
                        and <B>PhD</B> programmes in Computer Science and Information Technology.
                    </p>
                    <p>
                        All these programs are approved by All India Council for Technical Education (AICTE). Currently, there are 25 faculty members
                        working in the Department of CS &amp; IT conducting teaching and research under various areas of CS &amp; IT. The Department of
                        CS &amp; IT has focused on research in various cutting-edge areas such as <B>machine translation</B>, <B>adaptive systems</B>, <B>personalized
                        learning</B>, <B>bio-informatics</B>, <B>road dynamics</B>, <B>computer vision</B>, <B>web semantics</B>, <B>disease prediction</B>, <B>smart
                        computing</B>, <B>networking</B>, <B>security</B> etc.
                    </p>
                </Prose>
            </section>
        </InfoPage>
    )
}
