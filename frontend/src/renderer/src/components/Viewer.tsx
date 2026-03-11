/* eslint-disable @typescript-eslint/explicit-function-return-type */
import { useEffect, useState, useMemo } from 'react'
import { Viewer, ImageryLayer } from 'resium'
import { Ion, UrlTemplateImageryProvider } from 'cesium'
import { LuWind } from 'react-icons/lu'
import { IoRainy } from 'react-icons/io5'
import { IoCloudSharp } from 'react-icons/io5'
import { TbTemperatureCelsius } from 'react-icons/tb'
import { MdOutlineDoNotDisturbAlt } from 'react-icons/md'
import { Button } from '@mantine/core'

const Earth = () => {
  const [layerType, setLayerType] = useState<string>('clear')
  const [imageryProvider, setImageryProvider] = useState<UrlTemplateImageryProvider | null>(null)

  const googleProvider = useMemo(
    () =>
      new UrlTemplateImageryProvider({
        url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}',
        minimumLevel: 0,
        maximumLevel: 20
      }),
    []
  )
  //get layer as record and map it to url strings
  const layerUrls: Record<string, string> = {
    clouds: `https://tile.openweathermap.org/map/clouds_new/{z}/{x}/{y}.png?appid=${import.meta.env.VITE_WEATHER_KEY}`,
    rain: `https://tile.openweathermap.org/map/precipitation_new/{z}/{x}/{y}.png?appid=${import.meta.env.VITE_WEATHER_KEY}`,
    wind: `https://tile.openweathermap.org/map/wind_new/{z}/{x}/{y}.png?appid=${import.meta.env.VITE_WEATHER_KEY}`,
    temp: `https://tile.openweathermap.org/map/temp_new/{z}/{x}/{y}.png?appid=${import.meta.env.VITE_WEATHER_KEY}`,
    clear: ''
  }

  useEffect(() => {
    const setInitials = async () => {
      //setup cesium viewer
      Ion.defaultAccessToken = import.meta.env.VITE_CESIUM_TOKEN
    }
    setInitials()
  }, [])

  useEffect(() => {
    const setData = () => {
      if (layerType !== 'clear') {
        setImageryProvider(
          new UrlTemplateImageryProvider({
            url: layerUrls[layerType],
            minimumLevel: 0,
            maximumLevel: 6,
            credit: 'OpenWeatherMap'
          })
        )
      }
    }
    setData()
  }, [layerType])

  return (
    <div className="w-[100vw] h-[100vh]">
      <section className=" flex flex-col gap-2  justify-between absolute z-[999] right-2 top-12">
        <Button
          size="md"
          radius="md"
          variant="default"
          justify="center"
          title="Clouds"
          onClick={() => setLayerType('clouds')}
        >
          <IoCloudSharp />
        </Button>
        <Button
          size="md"
          radius="md"
          variant="default"
          justify="center"
          className="w-40"
          title="Preciptation"
          onClick={() => setLayerType('rain')}
        >
          <IoRainy />
        </Button>
        <Button
          size="md"
          radius="md"
          variant="default"
          justify="center"
          className="w-40"
          title="Winds"
          onClick={() => setLayerType('wind')}
        >
          <LuWind />
        </Button>
        <Button
          size="md"
          radius="md"
          variant="default"
          justify="center"
          className="w-40"
          title="Temp Zones"
          onClick={() => setLayerType('temp')}
        >
          <TbTemperatureCelsius />
        </Button>
        <Button
          size="md"
          radius="md"
          variant="default"
          justify="center"
          className="w-40"
          title="clear"
          onClick={() => {
            setLayerType('clear')
            setImageryProvider(null)
          }}
        >
          <MdOutlineDoNotDisturbAlt />
        </Button>
      </section>
      <Viewer
        full
        animation={false} // bottom-left clock widget
        timeline={false} // bottom timeline bar
        baseLayerPicker={false} // top-right layer switcher
        navigationHelpButton={false} // top-right ? button
        homeButton={false} // top-right home button
        sceneModePicker={false} // top-right 2D/3D toggle
        fullscreenButton={false} // bottom-right fullscreen
        infoBox={false} // click popup box
        selectionIndicator={false} // click target reticle
        style={{ position: 'relative', width: '100vw', height: '100vh', borderRadius: '15px' }}
      >
        <ImageryLayer imageryProvider={googleProvider} />
        {imageryProvider && (
          <ImageryLayer key={layerType} imageryProvider={imageryProvider} alpha={0.9} />
        )}
      </Viewer>
    </div>
  )
}

export default Earth
