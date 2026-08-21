import { MapPin, Briefcase, CheckCircle } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import type { Artisan } from '../types'
import { Rating, Badge, Button, Avatar } from './ui'

interface ArtisanCardProps {
  artisan: Artisan
  basePath?: string
}

export default function ArtisanCard({ artisan, basePath = '/client' }: ArtisanCardProps) {
  const navigate = useNavigate()

  return (
    <div className="bg-white border border-line rounded-xl p-5 hover:shadow-md hover:border-primary/20 transition-all duration-200 flex flex-col gap-4">
      <div className="flex items-start gap-3">
        <div className="relative">
          <Avatar src={artisan.profileImage} name={`${artisan.firstName} ${artisan.lastName}`} size="lg" />
          {artisan.verificationStatus === 'verified' && (
            <span className="absolute -bottom-0.5 -right-0.5 bg-verified text-white rounded-full p-0.5">
              <CheckCircle size={12} strokeWidth={3} />
            </span>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-display font-bold text-ink text-base leading-tight">
            {artisan.firstName} {artisan.lastName}
          </h3>
          <p className="text-sm text-slate mt-0.5">{artisan.services[0]}{artisan.services.length > 1 ? ` +${artisan.services.length - 1}` : ''}</p>
          <div className="flex items-center gap-1 mt-1">
            <Rating value={artisan.rating} count={artisan.reviewCount} />
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {artisan.services.slice(0, 3).map(s => (
          <Badge key={s} variant="default" size="sm">{s}</Badge>
        ))}
        {artisan.services.length > 3 && <Badge variant="neutral" size="sm">+{artisan.services.length - 3}</Badge>}
      </div>

      <div className="flex items-center justify-between text-xs text-slate">
        <span className="flex items-center gap-1"><MapPin size={12} />{artisan.city}, {artisan.state}</span>
        <span className="flex items-center gap-1"><Briefcase size={12} />{artisan.completedJobs} jobs</span>
        <span>{artisan.experience}</span>
      </div>

      <div className="flex items-center justify-between pt-1 border-t border-line">
        <div>
          <span className="text-xs text-slate">From</span>
          <span className="font-display font-bold text-ink ml-1">₦{artisan.startingPrice.toLocaleString()}</span>
        </div>
        <Button size="sm" onClick={() => navigate(`${basePath}/artisan/${artisan.id}`)}>
          View Profile
        </Button>
      </div>
    </div>
  )
}