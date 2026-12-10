import { useQuery } from '@tanstack/react-query'
import PropTypes from 'prop-types'
import { getTotalViews, getDailyViews } from '../api/events.js'
import { VictoryChart, VictoryTooltip, VictoryBar } from 'victory'

export function PostStats({ postId }) {
  const totalViews = useQuery({
    queryKey: ['totalViews', postId],
    queryFn: () => getTotalViews(postId),
  })
  const dailyViews = useQuery({
    queryKey: ['dailyViews', postId],
    queryFn: () => getDailyViews(postId),
  })

  if (totalViews.isLoading || dailyViews.isLoading) {
    return <div>loading stats...</div>
  }

  return (
    <div>
      <b>{totalViews.data?.views} total views</b>
      <div style={{ width: 512 }}>
        <h3>Daily Views</h3>
        <VictoryChart domainPadding={16}>
          <VictoryBar
            labelComponent={<VictoryTooltip />}
            data={(Array.isArray(dailyViews.data) ? dailyViews.data : []).map(
              (d) => ({
                x: new Date(d._id),
                y: d.views,
                label: `${new Date(d._id).toLocaleDateString()}: ${d.views} views`,
              }),
            )}
          />
        </VictoryChart>
      </div>
    </div>
  )
}

PostStats.propTypes = {
  postId: PropTypes.string.isRequired,
}
